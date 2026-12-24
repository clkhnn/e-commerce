import TeamMemberCard from '../components/TeamMemberCard';
import teamMember1 from '../assets/team/team-member-1.png';
import teamMember2 from '../assets/team/team-member-2.png';
import teamMember3 from '../assets/team/team-member-3.png';
import teamMember4 from '../assets/team/team-member-4.png';
import teamMember5 from '../assets/team/team-member-5.png';
import teamMember6 from '../assets/team/team-member-6.png';
import teamMember7 from '../assets/team/team-member-7.png';
import teamMember8 from '../assets/team/team-member-8.png';
import teamMember9 from '../assets/team/team-member-9.png';

const teamMembers = [
  {
    name: 'Gökhan Özdemir',
    profession: 'Project Manager',
    image: teamMember1,
  },
  {
    name: 'Mustafa Çelikhan Çelik',
    profession: 'Full Stack Developer',
    image: teamMember2,
  },
  { name: 'Username', profession: 'Profession', image: teamMember3 },
  { name: 'Username', profession: 'Profession', image: teamMember4 },
  { name: 'Username', profession: 'Profession', image: teamMember5 },
  { name: 'Username', profession: 'Profession', image: teamMember6 },
  { name: 'Username', profession: 'Profession', image: teamMember7 },
  { name: 'Username', profession: 'Profession', image: teamMember8 },
  { name: 'Username', profession: 'Profession', image: teamMember9 },
];

function TeamPage() {
  return (
    <main className="w-full">
      <section className="w-full bg-white">
  <div className="mx-auto flex w-full max-w-[1050px] flex-col items-center px-4 py-[30px] xl:gap-[112px] xl:px-0 xl:py-[112px]">
    <div className="flex w-full flex-col items-center py-[45px] xl:py-0">
  <h2 className="w-[302px] text-center text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252B42] xl:w-full">
    <span>Meet Our</span>
    <br className="xl:hidden" />
    <span className="xl:ml-[10px]">Team</span>
  </h2>

  <p className="mt-[30px] w-full max-w-[287px] text-center text-[14px] font-medium leading-[20px] tracking-[0.2px] text-[#737373] md:max-w-[447px]">
    Problems trying to resolve the conflict between the two major realms of
    Classical physics: Newtonian mechanics
  </p>
</div>

    <div className="flex w-full flex-wrap justify-center gap-x-[30px] gap-y-[30px] xl:gap-y-[112px]">
      {teamMembers.map((member, index) => (
        <TeamMemberCard
          key={index}
          name={member.name}
          profession={member.profession}
          image={member.image}
        />
      ))}
    </div>
  </div>
</section>
    </main>
  );
}

export default TeamPage;