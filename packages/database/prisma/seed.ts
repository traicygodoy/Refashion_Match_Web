import { PrismaClient, RoleName } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const ROLE_DESCRIPTIONS: Record<RoleName, string> = {
  CONSUMER: 'Consumidor que possui roupas para transformação',
  DESIGNER: 'Designer criativo que sugere transformações',
  SEAMSTRESS: 'Costureira que executa as transformações',
  ADMIN: 'Administrador da plataforma',
};

async function seedRoles() {
  const roles = await Promise.all(
    Object.values(RoleName).map((name) =>
      prisma.role.upsert({
        where: { name },
        update: {},
        create: { name, description: ROLE_DESCRIPTIONS[name] },
      }),
    ),
  );

  console.log('✅ Roles:', roles.map((r) => r.name).join(', '));
  return roles;
}

async function seedAdmin(adminRoleId: string) {
  const passwordHash = await bcrypt.hash('Admin@123456', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@refashion.com' },
    update: {},
    create: {
      name: 'Admin REfashion',
      email: 'admin@refashion.com',
      passwordHash,
      roles: {
        create: { roleId: adminRoleId },
      },
      profile: {
        create: { specialties: [] },
      },
    },
  });

  console.log('✅ Admin:', admin.email);
}

async function seedDonationPartners() {
  const partners = [
    {
      name: 'Instituto Moda Sustentável',
      description: 'ONG dedicada à educação e práticas de moda sustentável no Brasil',
      website: 'https://modasus.org.br',
    },
    {
      name: 'Rede Costura Social',
      description: 'Capacitação de costureiras em comunidades vulneráveis',
      website: 'https://costurasocial.org.br',
    },
  ];

  for (const partner of partners) {
    await prisma.donationPartner.upsert({
      where: { name: partner.name },
      update: {},
      create: partner,
    });
  }

  console.log('✅ Parceiros de doação criados');
}

async function seedRewards() {
  const existingCount = await prisma.reward.count();
  if (existingCount > 0) {
    console.log('⏭️  Recompensas já existem — pulando seed');
    return;
  }

  await prisma.reward.createMany({
    data: [
      {
        name: '10% de desconto',
        description: 'Desconto de 10% no próximo serviço de transformação',
        type: 'DISCOUNT_PERCENT',
        discountPercent: 10,
        pointsCost: 100,
        status: 'ACTIVE',
      },
      {
        name: 'R$ 25,00 de desconto',
        description: 'Crédito de R$ 25,00 para usar no Marketplace',
        type: 'DISCOUNT_FIXED',
        discountFixed: 25.0,
        pointsCost: 200,
        status: 'ACTIVE',
      },
      {
        name: 'Badge Eco Warrior',
        description: 'Badge exclusivo de sustentabilidade para o seu perfil',
        type: 'BADGE',
        pointsCost: 50,
        status: 'ACTIVE',
      },
    ],
  });

  console.log('✅ Recompensas criadas');
}

async function main() {
  console.log('\n🌱 Iniciando seed do banco de dados...\n');

  const roles = await seedRoles();
  const adminRole = roles.find((r) => r.name === RoleName.ADMIN);
  if (!adminRole) throw new Error('Role ADMIN não encontrada');

  await seedAdmin(adminRole.id);
  await seedDonationPartners();
  await seedRewards();

  console.log('\n✅ Seed concluído com sucesso!\n');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
