import facebookIcon from '../assets/team/facebook.svg';
import instagramIcon from '../assets/team/instagram.svg';
import twitterIcon from '../assets/team/twitter.svg';

function TeamMemberCard({ name, profession, image }) {
  return (
    <div className="flex w-[316px] shrink-0 flex-col items-center overflow-hidden bg-white">
      <div className="h-[231px] w-full overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex w-full flex-col items-center gap-[10px] p-[30px]">
        <p className="text-center text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]">
          {name}
        </p>

        <p className="text-center text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
          {profession}
        </p>

        <div className="flex items-center justify-center gap-[20px]">
          <img src={facebookIcon} alt="" className="h-[24px] w-[24px]" />
          <img src={instagramIcon} alt="" className="h-[24px] w-[24px]" />
          <img src={twitterIcon} alt="" className="h-[19.765px] w-[24px]" />
        </div>
      </div>
    </div>
  );
}

export default TeamMemberCard;