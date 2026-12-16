import {
  PrismaClient,
  RoleName,
  MatchStatus,
  ProductCategory,
  ProductCondition,
  ProductStatus,
  SwipeActionType,
  ConversationType,
  MessageType,
  NotificationType,
} from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';

const prisma = new PrismaClient();

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function imageUrl(id: string): string {
  if (id.startsWith('local:')) {
    // Served from Next.js /public/products/ directory
    const slug = id.replace('local:', '');
    return `/products/${slug}.png`;
  }
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&h=600&q=80`;
}

async function findOrCreateConversation(
  userAId: string,
  userBId: string,
): Promise<string> {
  const existing = await prisma.conversation.findFirst({
    where: {
      AND: [
        { participants: { some: { userId: userAId } } },
        { participants: { some: { userId: userBId } } },
      ],
    },
  });
  if (existing) return existing.id;

  const conv = await prisma.conversation.create({
    data: {
      type: ConversationType.DIRECT,
      participants: {
        create: [{ userId: userAId }, { userId: userBId }],
      },
    },
  });
  return conv.id;
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('\n🌱 Seed de demonstração REfashion Match\n');

  // Em produção o seed roda a cada deploy; sem esta trava ele apagaria swipes e matches.
  // As notificações são a última etapa, então indicam que o seed anterior terminou.
  if (
    process.env['SEED_ONLY_IF_EMPTY'] === 'true' &&
    (await prisma.notification.count()) > 0
  ) {
    console.log('⏭️  Banco já populado, seed ignorado.\n');
    return;
  }

  // ── 1. ROLES ────────────────────────────────────────────────────────────────
  const roleDescriptions: Record<RoleName, string> = {
    CONSUMER: 'Consumidor que possui roupas para transformação',
    DESIGNER: 'Designer criativo que sugere transformações',
    SEAMSTRESS: 'Costureira que executa as transformações',
    ADMIN: 'Administrador da plataforma',
  };

  const roleMap: Partial<Record<RoleName, string>> = {};
  for (const name of Object.values(RoleName)) {
    const role = await prisma.role.upsert({
      where: { name },
      update: {},
      create: { name, description: roleDescriptions[name] },
    });
    roleMap[name] = role.id;
  }
  console.log('✅ Roles:', Object.keys(roleMap).join(', '));

  // ── 2. USERS ────────────────────────────────────────────────────────────────
  const demoHash = await bcrypt.hash('Demo@123', 10);
  // Sem ADMIN_PASSWORD, a conta admin recebe uma senha aleatória que ninguém conhece.
  const adminPassword = process.env['ADMIN_PASSWORD'] || randomBytes(24).toString('hex');
  const adminHash = await bcrypt.hash(adminPassword, 10);

  interface UserSeed {
    name: string;
    email: string;
    hash: string;
    role: RoleName;
    bio: string;
    specialties: string[];
    priceMin?: number;
    priceMax?: number;
    rating?: number;
    ratingCount?: number;
  }

  const userSeeds: UserSeed[] = [
    {
      name: 'Admin REfashion',
      email: 'admin@refashion.com',
      hash: adminHash,
      role: RoleName.ADMIN,
      bio: 'Administrador da plataforma REfashion Match.',
      specialties: [],
    },
    {
      name: 'Clara Costa',
      email: 'clara@refashion.com',
      hash: demoHash,
      role: RoleName.DESIGNER,
      bio: 'Designer de moda circular com 5 anos de experiência em upcycling e customizações exclusivas.',
      specialties: ['Upcycling', 'Bordados', 'Patchwork', 'Tingimento natural'],
      priceMin: 80,
      priceMax: 350,
      rating: 4.8,
      ratingCount: 23,
    },
    {
      name: 'Joana Silva',
      email: 'joana@refashion.com',
      hash: demoHash,
      role: RoleName.SEAMSTRESS,
      bio: 'Costureira com 10 anos de experiência em ajustes finos e customizações artesanais.',
      specialties: ['Ajustes', 'Reformas', 'Bordados à mão', 'Crochê'],
      priceMin: 35,
      priceMax: 200,
      rating: 4.9,
      ratingCount: 41,
    },
    {
      name: 'Paula Cristina',
      email: 'paula@refashion.com',
      hash: demoHash,
      role: RoleName.CONSUMER,
      bio: 'Apaixonada por moda sustentável e economia circular.',
      specialties: [],
    },
    {
      name: 'Demo Refashion',
      email: 'demo@refashion.com',
      hash: demoHash,
      role: RoleName.CONSUMER,
      bio: 'Explorador de moda circular e consumo consciente.',
      specialties: [],
    },
    {
      name: 'Marcos Oliveira',
      email: 'marcos@refashion.com',
      hash: demoHash,
      role: RoleName.CONSUMER,
      bio: 'Entusiasta de moda circular e reutilização criativa.',
      specialties: [],
    },
  ];

  const userIds: Record<string, string> = {};

  for (const seed of userSeeds) {
    const roleId = roleMap[seed.role]!;
    const user = await prisma.user.upsert({
      where: { email: seed.email },
      update: { name: seed.name, passwordHash: seed.hash },
      create: {
        name: seed.name,
        email: seed.email,
        passwordHash: seed.hash,
        roles: { create: { roleId } },
        profile: {
          create: {
            bio: seed.bio,
            specialties: seed.specialties,
            priceRangeMin: seed.priceMin,
            priceRangeMax: seed.priceMax,
            rating: seed.rating,
            ratingCount: seed.ratingCount ?? 0,
          },
        },
      },
    });
    const key = seed.email.split('@')[0]!;
    userIds[key] = user.id;
  }

  const admin = userIds['admin']!;
  const clara = userIds['clara']!;
  const joana = userIds['joana']!;
  const paula = userIds['paula']!;
  const demo = userIds['demo']!;
  const marcos = userIds['marcos']!;

  console.log('✅ Usuários:', Object.keys(userIds).join(', '));

  // ── 3. PRODUCTS + IMAGES ────────────────────────────────────────────────────
  interface ProductSeed {
    title: string;
    description: string;
    price: number;
    category: ProductCategory;
    condition: ProductCondition;
    ownerId: string;
    // Unsplash photo ID — imagem coerente com a descrição do produto
    imageId: string;
    imageAlt: string;
  }

  const productSeeds: ProductSeed[] = [
    {
      title: 'Jaqueta Jeans Reaproveitada',
      description:
        'Jaqueta jeans vintage com costura artesanal reforçada. Ideal para bordados ou patchwork. Tamanho M.',
      price: 85,
      category: ProductCategory.JACKET,
      condition: ProductCondition.GOOD,
      ownerId: clara,
      imageId: '1551537482-f2075a1d41f2', // denim jacket
      imageAlt: 'Jaqueta jeans vintage reaproveitada',
    },
    {
      title: 'Vestido Floral com Bordados',
      description:
        'Vestido midi floral com bordados feitos à mão. Tecido leve, ideal para customizações. Tamanho P.',
      price: 120,
      category: ProductCategory.DRESS,
      condition: ProductCondition.LIKE_NEW,
      ownerId: joana,
      imageId: '1515372039744-b8f02a3ae446', // floral dress
      imageAlt: 'Vestido floral com bordados artesanais',
    },
    {
      title: 'Camisa Social Customizada',
      description:
        'Camisa branca com aplicações em renda artesanal. Estilo casual chic único. Tamanho G.',
      price: 65,
      category: ProductCategory.SHIRT,
      condition: ProductCondition.GOOD,
      ownerId: clara,
      imageId: 'local:camisa-social', // SVG local em /public/products/
      imageAlt: 'Camisa social com renda artesanal',
    },
    {
      title: 'Calça Jeans com Patchwork',
      description:
        'Calça jeans com aplicações coloridas de patchwork. Design exclusivo e sustentável. Tamanho 38.',
      price: 90,
      category: ProductCategory.PANTS,
      condition: ProductCondition.GOOD,
      ownerId: paula,
      imageId: 'local:calca-patchwork', // SVG local em /public/products/
      imageAlt: 'Calça jeans patchwork colorida',
    },
    {
      title: 'Blazer Reciclado Elegante',
      description:
        'Blazer oversized com forro xadrez artesanal. Acabamento premium e costura reforçada. Tamanho M.',
      price: 150,
      category: ProductCategory.JACKET,
      condition: ProductCondition.LIKE_NEW,
      ownerId: marcos,
      imageId: '1507679799987-c73779587ccf', // blazer / suit jacket
      imageAlt: 'Blazer reciclado elegante',
    },
    {
      title: 'Vestido de Festa Renovado',
      description:
        'Vestido longo renovado com chiffon. Caimento impecável para ocasiões especiais. Tamanho M.',
      price: 180,
      category: ProductCategory.DRESS,
      condition: ProductCondition.GOOD,
      ownerId: joana,
      imageId: 'local:vestido-festa', // SVG local em /public/products/
      imageAlt: 'Vestido de festa renovado',
    },
    {
      title: 'Camiseta Artesanal Shibori',
      description:
        'Camiseta 100% algodão com estampa shibori feita à mão. Cada peça é única. Tamanho G.',
      price: 55,
      category: ProductCategory.SHIRT,
      condition: ProductCondition.NEW,
      ownerId: clara,
      imageId: '1583743814966-8936f5b7be1a', // tie-dye / shibori shirt
      imageAlt: 'Camiseta com estampa shibori artesanal',
    },
    {
      title: 'Saia Midi Upcycled',
      description:
        'Saia midi criada a partir de retalhos premium. Design exclusivo e moderno. Tamanho P/M.',
      price: 75,
      category: ProductCategory.OTHER,
      condition: ProductCondition.NEW,
      ownerId: marcos,
      imageId: '1506629082955-511b1aa562c8', // midi skirt
      imageAlt: 'Saia midi upcycled',
    },
    {
      title: 'Bolsa de Tecido Reutilizado',
      description:
        'Bolsa tote artesanal de retalhos de jeans e lona. Resistente, moderna, comporta notebook 14".',
      price: 45,
      category: ProductCategory.ACCESSORY,
      condition: ProductCondition.NEW,
      ownerId: paula,
      imageId: '1591561954557-26941169b49e', // canvas tote bag
      imageAlt: 'Bolsa tote de tecido artesanal',
    },
    {
      title: 'Calça Fluida Vintage',
      description:
        'Calça pantacourt de tecido fluido reutilizado. Estampa xadrez em tons terrosos. Tamanho M.',
      price: 95,
      category: ProductCategory.PANTS,
      condition: ProductCondition.LIKE_NEW,
      ownerId: demo,
      imageId: '1509631179647-0177331693ae', // wide-leg / fluid pants
      imageAlt: 'Calça fluida vintage xadrez',
    },
  ];

  const productIds: string[] = [];

  for (let i = 0; i < productSeeds.length; i++) {
    const seed = productSeeds[i]!;

    const existing = await prisma.product.findFirst({
      where: { title: seed.title, ownerId: seed.ownerId },
    });

    if (existing) {
      productIds.push(existing.id);
      continue;
    }

    const product = await prisma.product.create({
      data: {
        title: seed.title,
        description: seed.description,
        price: seed.price,
        category: seed.category,
        condition: seed.condition,
        status: ProductStatus.ACTIVE,
        ownerId: seed.ownerId,
        images: {
          create: {
            url: imageUrl(seed.imageId),
            storageKey: `demo-product-image-${i + 1}`,
            altText: seed.imageAlt,
            mimeType: 'image/jpeg',
            sizeBytes: 102400,
            width: 800,
            height: 600,
            order: 0,
            uploadedById: seed.ownerId,
          },
        },
      },
    });

    productIds.push(product.id);
  }

  // Atualiza URLs de imagem para produtos já existentes (idempotência)
  for (let i = 0; i < productSeeds.length; i++) {
    const seed = productSeeds[i]!;
    await prisma.image.updateMany({
      where: { storageKey: `demo-product-image-${i + 1}` },
      data: { url: imageUrl(seed.imageId) },
    });
  }

  console.log(`✅ Produtos: ${productIds.length}`);

  // ── 4. SWIPES + MATCHES ──────────────────────────────────────────────────────
  // Reset completo para garantir idempotência e estado previsível para a demo.
  // Ordem obrigatória: Match referencia Swipe por FK → deleta Match antes de Swipe.
  await prisma.match.deleteMany({});
  await prisma.swipe.deleteMany({});

  // Demo swipes apenas nos 2 primeiros produtos; os demais (índices 2–8) ficam disponíveis
  // no feed — garantindo ≥ 4 sugestões visíveis para a demonstração.
  const demoProductSwipes = [
    { productIdx: 0, action: SwipeActionType.LIKE },
    { productIdx: 1, action: SwipeActionType.PASS },
  ];

  for (const s of demoProductSwipes) {
    await prisma.swipe.create({
      data: { actorId: demo, targetProductId: productIds[s.productIdx]!, action: s.action },
    });
  }

  // Clara (DESIGNER) dá LIKE na "Calça Fluida Vintage" de demo → swipe profissional
  const claraProfSwipe = await prisma.swipe.create({
    data: { actorId: clara, targetProductId: productIds[9]!, action: SwipeActionType.LIKE },
  });

  // Joana dá LIKE na "Calça Fluida Vintage" de demo → swipe profissional
  const joanaProfSwipe = await prisma.swipe.create({
    data: { actorId: joana, targetProductId: productIds[9]!, action: SwipeActionType.LIKE },
  });

  // Paula dá LIKE na "Calça Fluida Vintage" de demo → swipe profissional
  const paulaProfSwipe = await prisma.swipe.create({
    data: { actorId: paula, targetProductId: productIds[9]!, action: SwipeActionType.LIKE },
  });

  // Marcos também dá LIKE na peça de demo (sem match pois marcos é CONSUMER)
  await prisma.swipe.create({
    data: { actorId: marcos, targetProductId: productIds[9]!, action: SwipeActionType.LIKE },
  });

  // Demo (CONSUMER) dá LIKE em Clara, Joana e Paula para sua própria peça
  const demoConsumerSwipeClara = await prisma.swipe.create({
    data: { actorId: demo, targetUserId: clara, forProductId: productIds[9]!, action: SwipeActionType.LIKE },
  });
  const demoConsumerSwipeJoana = await prisma.swipe.create({
    data: { actorId: demo, targetUserId: joana, forProductId: productIds[9]!, action: SwipeActionType.LIKE },
  });
  const demoConsumerSwipePaula = await prisma.swipe.create({
    data: { actorId: demo, targetUserId: paula, forProductId: productIds[9]!, action: SwipeActionType.LIKE },
  });

  // Matches mútuos
  const matchClara = await prisma.match.create({
    data: {
      productId: productIds[9]!,
      consumerId: demo,
      professionalId: clara,
      professionalSwipeId: claraProfSwipe.id,
      consumerSwipeId: demoConsumerSwipeClara.id,
      status: MatchStatus.ACTIVE,
    },
  });
  const matchJoana = await prisma.match.create({
    data: {
      productId: productIds[9]!,
      consumerId: demo,
      professionalId: joana,
      professionalSwipeId: joanaProfSwipe.id,
      consumerSwipeId: demoConsumerSwipeJoana.id,
      status: MatchStatus.ACTIVE,
    },
  });
  const matchPaula = await prisma.match.create({
    data: {
      productId: productIds[9]!,
      consumerId: demo,
      professionalId: paula,
      professionalSwipeId: paulaProfSwipe.id,
      consumerSwipeId: demoConsumerSwipePaula.id,
      status: MatchStatus.ACTIVE,
    },
  });

  console.log(`✅ Swipes: ${demoProductSwipes.length + 7} criados`);
  console.log(`✅ Matches: demo ↔ clara "${matchClara.id.slice(0, 8)}...", demo ↔ joana "${matchJoana.id.slice(0, 8)}...", demo ↔ paula "${matchPaula.id.slice(0, 8)}..."`);

  // ── 5. CONVERSATIONS + MESSAGES ─────────────────────────────────────────────
  const convClaraId = await findOrCreateConversation(demo, clara);
  const convJoanaId = await findOrCreateConversation(demo, joana);

  // Conversation demo ↔ clara
  const claraMessages = [
    {
      s: demo,
      t: -8 * 3600,
      c: 'Olá Clara! Vi sua Jaqueta Jeans Reaproveitada e me interessei. Ainda está disponível?',
    },
    {
      s: clara,
      t: -7 * 3600,
      c: 'Oi! Sim, está disponível! Você quer a peça como está ou gostaria de uma customização?',
    },
    {
      s: demo,
      t: -6 * 3600,
      c: 'Gostaria de uma customização! Imagino bordados artesanais na gola e nos punhos.',
    },
    {
      s: clara,
      t: -5 * 3600,
      c: 'Adorei a ideia! Me conta mais sobre o estilo que você imagina.',
    },
    {
      s: demo,
      t: -4 * 3600,
      c: 'Quero algo com flores silvestres em tons terrosos. Feito à mão mesmo.',
    },
    {
      s: clara,
      t: -3 * 3600,
      c: 'Perfeito! É exatamente o meu estilo. Consigo entregar em 2 semanas. R$120 pela transformação. O que acha?',
    },
    {
      s: demo,
      t: -2 * 3600,
      c: 'Fechado! Quando posso enviar a peça para você?',
    },
    {
      s: clara,
      t: -1 * 3600,
      c: 'Pode enviar quando quiser! Te mando o endereço agora 😊',
    },
  ];

  const claraCount = await prisma.message.count({ where: { conversationId: convClaraId } });
  if (claraCount === 0) {
    for (const m of claraMessages) {
      await prisma.message.create({
        data: {
          conversationId: convClaraId,
          senderId: m.s,
          content: m.c,
          type: MessageType.TEXT,
          createdAt: new Date(Date.now() + m.t * 1000),
        },
      });
    }
    await prisma.conversation.update({
      where: { id: convClaraId },
      data: { lastMessageAt: new Date(Date.now() - 3600000) },
    });
  }

  // Conversation demo ↔ joana
  const joanaMessages = [
    {
      s: demo,
      t: -24 * 3600,
      c: 'Oi Joana! Vi seu Vestido Floral e adorei os bordados. Você faz ajustes de tamanho também?',
    },
    {
      s: joana,
      t: -23 * 3600,
      c: 'Oi! Faço sim! Tenho experiência com todo tipo de ajuste e customização.',
    },
    {
      s: demo,
      t: -22 * 3600,
      c: 'Que ótimo! Preciso que fique mais justo na cintura e 3 cm mais curto.',
    },
    {
      s: joana,
      t: -21 * 3600,
      c: 'Tranquilo! São ajustes simples. Consigo fazer em 3 a 4 dias úteis.',
    },
    { s: demo, t: -20 * 3600, c: 'Perfeito! Quanto você cobraria?' },
    { s: joana, t: -19 * 3600, c: 'Para esses dois ajustes, R$40. O que acha?' },
    {
      s: demo,
      t: -18 * 3600,
      c: 'Ótimo preço! Vamos fechar. Como faço para te enviar o vestido?',
    },
  ];

  const joanaCount = await prisma.message.count({ where: { conversationId: convJoanaId } });
  if (joanaCount === 0) {
    for (const m of joanaMessages) {
      await prisma.message.create({
        data: {
          conversationId: convJoanaId,
          senderId: m.s,
          content: m.c,
          type: MessageType.TEXT,
          createdAt: new Date(Date.now() + m.t * 1000),
        },
      });
    }
    await prisma.conversation.update({
      where: { id: convJoanaId },
      data: { lastMessageAt: new Date(Date.now() - 18 * 3600000) },
    });
  }

  console.log('✅ Conversas e mensagens criadas');

  // ── 6. NOTIFICATIONS ────────────────────────────────────────────────────────
  const notifCount = await prisma.notification.count({ where: { recipientId: demo } });
  if (notifCount === 0) {
    await prisma.notification.createMany({
      data: [
        {
          recipientId: demo,
          type: NotificationType.SYSTEM,
          title: 'Bem-vindo ao REfashion Match! 🌿',
          body: 'Explore as peças, faça seus matches e conecte-se com designers e costureiras.',
          readAt: new Date(Date.now() - 48 * 3600000),
          createdAt: new Date(Date.now() - 48 * 3600000),
        },
        {
          recipientId: demo,
          type: NotificationType.MATCH,
          title: 'Nova curtida na sua peça!',
          body: 'Clara Costa demonstrou interesse na sua Calça Fluida Vintage.',
          createdAt: new Date(Date.now() - 5 * 3600000),
        },
        {
          recipientId: demo,
          type: NotificationType.MESSAGE,
          title: 'Nova mensagem de Clara Costa',
          body: 'Pode enviar quando quiser! Te mando o endereço agora 😊',
          createdAt: new Date(Date.now() - 3600000),
        },
      ],
    });
  }
  console.log('✅ Notificações criadas');

  // ── SUMMARY ─────────────────────────────────────────────────────────────────
  const [users, products, swipes, matches, convs, msgs, notifs] = await Promise.all([
    prisma.user.count(),
    prisma.product.count(),
    prisma.swipe.count(),
    prisma.match.count(),
    prisma.conversation.count(),
    prisma.message.count(),
    prisma.notification.count(),
  ]);

  console.log('\n📊 Banco de dados:');
  console.log(`   Usuários:      ${users}`);
  console.log(`   Produtos:      ${products}`);
  console.log(`   Swipes:        ${swipes}`);
  console.log(`   Matches:       ${matches}`);
  console.log(`   Conversas:     ${convs}`);
  console.log(`   Mensagens:     ${msgs}`);
  console.log(`   Notificações:  ${notifs}`);
  console.log('\n✅ Seed concluído!\n');
  console.log('─────────────────────────────────────');
  console.log('📧 demo@refashion.com   → Demo@123');
  console.log('👤 admin@refashion.com  → valor de ADMIN_PASSWORD (aleatória se não definida)');
  console.log('─────────────────────────────────────\n');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
