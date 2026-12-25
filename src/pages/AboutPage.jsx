import technologyImage from '../assets/about/technology-1.png';
import desktopEllipse1 from '../assets/about/desktop-ellipse-1.svg';
import desktopEllipse2 from '../assets/about/desktop-ellipse-2.svg';
import desktopEllipse3 from '../assets/about/desktop-ellipse-3.svg';
import desktopEllipse4 from '../assets/about/desktop-ellipse-4.svg';
import mobileEllipse1 from '../assets/about/mobile-ellipse-1.svg';
import mobileEllipse2 from '../assets/about/mobile-ellipse-2.svg';
import mobileEllipse3 from '../assets/about/mobile-ellipse-3.svg';
import mobileEllipse4 from '../assets/about/mobile-ellipse-4.svg';
import videoThumbnail from '../assets/about/video-thumbnail.png';
import desktopPlay from '../assets/about/desktop-play.svg';
import mobilePlay from '../assets/about/mobile-play.svg';
import TeamMemberCard from '../components/TeamMemberCard';
import teamUser1 from '../assets/about/team-user-1.png';
import teamUser2 from '../assets/about/team-user-2.png';
import teamUser3 from '../assets/about/team-user-3.png';
import clientDesktop1 from '../assets/about/client-desktop-1.svg';
import clientDesktop2 from '../assets/about/client-desktop-2.svg';
import clientDesktop3 from '../assets/about/client-desktop-3.svg';
import clientDesktop4 from '../assets/about/client-desktop-4.svg';
import clientDesktop5 from '../assets/about/client-desktop-5.svg';
import clientDesktop6 from '../assets/about/client-desktop-6.svg';
import clientMobile1 from '../assets/about/client-mobile-1.svg';
import clientMobile2 from '../assets/about/client-mobile-2.svg';
import clientMobile3 from '../assets/about/client-mobile-3.svg';
import clientMobile4 from '../assets/about/client-mobile-4.svg';
import clientMobile5 from '../assets/about/client-mobile-5.svg';
import clientMobile6 from '../assets/about/client-mobile-6.svg';
import workWithUsImage from '../assets/about/work-with-us.png';

function AboutPage() {
  return (
    <main className="w-full">
      <section className="w-full overflow-hidden bg-white">
        <div className="mx-auto flex h-[1080px] w-full max-w-[1200px] flex-col items-center justify-center gap-[41px] lg:h-auto lg:min-h-[638px] lg:flex-row lg:justify-between lg:gap-0 lg:px-6 lg:py-[112px]">
          <div className="flex h-[590px] w-full max-w-[418px] flex-col items-center justify-center gap-[40px] text-center lg:h-auto lg:max-w-none lg:w-[56%] lg:items-start lg:text-left">
            <div className="flex flex-col items-center gap-[40px] lg:items-start lg:gap-[35px]">
              <p className="hidden text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42] lg:block">
                ABOUT COMPANY
              </p>

              <h1 className="text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252B42] lg:text-[58px] lg:leading-[80px]">
                ABOUT US
              </h1>

              <p className="w-[360px] max-w-full text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#737373] lg:max-w-[376px]">
                We know how large
                <br className="lg:hidden" />
                {' '}objects will act, but things
                <br className="lg:hidden" />
                {' '}on a small scale just do
                <br className="lg:hidden" />
                {' '}not act that way.
              </p>
            </div>

            <button
              type="button"
              className="rounded-[5px] bg-[#23A6F0] px-[40px] py-[15px] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
            >
              Get Quote Now
            </button>
          </div>

          <div className="relative h-[440px] w-[387px] max-w-full shrink-0 lg:aspect-[415/280] lg:h-auto lg:w-[40%] lg:max-w-[480px]">
            <img
              src={mobileEllipse1}
              alt=""
              className="absolute left-[39.67px] top-[35.26px] z-0 h-[295.646px] w-[295.646px] lg:hidden"
            />

            <img
              src={mobileEllipse2}
              alt=""
              className="absolute left-[4px] top-[42.56px] z-0 h-[47.269px] w-[47.269px] lg:hidden"
            />

            <img
              src={technologyImage}
              alt="Technology illustration"
              className="absolute left-[5.58px] top-[0.81px] z-10 h-[439.193px] w-[375.725px] max-w-none object-cover lg:inset-0 lg:h-full lg:w-full lg:object-contain"
            />

            <img
              src={mobileEllipse3}
              alt=""
              className="absolute right-[25.9px] top-[186.52px] z-20 h-[18.478px] w-[18.478px] lg:hidden"
            />

            <img
              src={mobileEllipse4}
              alt=""
              className="absolute right-[21.6px] top-[109.6px] z-20 h-[9.024px] w-[9.024px] lg:hidden"
            />

            <img
              src={mobileEllipse4}
              alt=""
              className="absolute left-[18.61px] top-[284.92px] z-20 h-[9.024px] w-[9.024px] lg:hidden"
            />

            <img
              src={desktopEllipse1}
              alt=""
              className="absolute left-[10%] top-[5%] z-0 hidden h-[300px] w-[300px] lg:block"
            />

            <img
              src={desktopEllipse2}
              alt=""
              className="absolute left-0 top-[10%] z-0 hidden h-[47px] w-[47px] lg:block"
            />

            <img
              src={desktopEllipse3}
              alt=""
              className="absolute right-[5%] top-[45%] z-20 hidden h-[19px] w-[19px] lg:block"
            />

            <img
              src={desktopEllipse4}
              alt=""
              className="absolute right-[2%] top-[25%] z-20 hidden h-[10px] w-[10px] lg:block"
            />
          </div>
        </div>
      </section>

      <section className="h-[500px] w-full bg-white lg:min-h-[236px] lg:h-auto">
        <div className="mx-auto flex w-full max-w-[414px] flex-col items-center gap-[60px] px-4 py-[80px] lg:max-w-[1200px] lg:flex-row lg:items-center lg:justify-between lg:gap-0 lg:px-6 lg:py-0">
          <div className="flex w-full flex-col items-center gap-[24px] py-[24px] text-center lg:w-[42%] lg:items-start lg:gap-[20px] lg:py-0 lg:text-left">
            <p className="text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#E74040] lg:font-bold lg:leading-[24px]">
              Problems trying
            </p>

            <h2 className="w-[269px] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252B42] lg:w-full">
              Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
            </h2>
          </div>

          <p className="w-[306px] max-w-full text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373] lg:w-[48%] lg:text-[16px] lg:leading-[24px]">
            Problems trying to resolve the conflict between the two major realms of
            Classical physics: Newtonian mechanics
          </p>
        </div>
      </section>

      <section className="flex h-[1006px] w-full items-center justify-center bg-white lg:min-h-[264px] lg:h-auto">
        <div className="flex w-full flex-col items-center py-[100px] lg:mx-auto lg:max-w-[1200px] lg:flex-row lg:justify-between lg:px-6 lg:py-0">
          <div className="flex w-[329px] flex-col items-center py-[45px] lg:w-full lg:flex-row lg:justify-between lg:py-0">
            <div className="flex flex-col items-center gap-[100px] lg:w-full lg:flex-row lg:justify-between lg:gap-0">
              <div className="flex flex-col items-center text-center">
                <h2 className="text-[58px] font-bold leading-[80px] tracking-[0.2px] text-[#252B42]">
                  15K
                </h2>
                <p className="text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#737373]">
                  Happy Customers
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <h2 className="text-[58px] font-bold leading-[80px] tracking-[0.2px] text-[#252B42]">
                  150K
                </h2>
                <p className="text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#737373]">
                  Monthly Visitors
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <h2 className="text-[58px] font-bold leading-[80px] tracking-[0.2px] text-[#252B42]">
                  15
                </h2>
                <p className="text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#737373]">
                  Countries Worldwide
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <h2 className="text-[58px] font-bold leading-[80px] tracking-[0.2px] text-[#252B42]">
                  100+
                </h2>
                <p className="text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#737373]">
                  Top Partners
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="flex h-[477px] w-full items-center justify-center bg-white lg:min-h-[764px] lg:h-auto">
        <div className="relative flex h-[316px] w-[307px] shrink-0 items-center justify-center overflow-hidden rounded-[12.3px] lg:h-[540px] lg:w-[989px] lg:rounded-[20px]">
          <img
            src={videoThumbnail}
            alt="Video preview"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[14.583%] to-[#383838d6]" />
          <div className="relative z-10 flex h-[45.261px] w-[45.261px] items-center justify-center rounded-full bg-[#23A6F0]">
            <img
              src={mobilePlay}
              alt="Play"
              className="h-[14.144px] w-[11.684px] lg:hidden"
            />
            <img
              src={desktopPlay}
              alt="Play"
              className="hidden h-[14.144px] w-[11.684px] lg:block"
            />
          </div>
        </div>
      </section>
      <section className="flex min-h-[1627px] w-full flex-col items-center bg-white lg:min-h-0">
  <div className="flex w-full flex-col items-center pt-[30px] lg:max-w-[1050px] lg:gap-[112px] lg:py-[112px] lg:pt-[112px]">
    <div className="flex w-[361px] flex-col items-center py-[45px] lg:w-[607px] lg:py-0">
      <div className="flex w-[302px] flex-col items-center gap-[10px] text-center lg:w-full">
        <h2 className="text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252B42]">
          <span className="block lg:inline">Meet Our</span>
          <span className="block lg:ml-[10px] lg:inline">Team</span>
        </h2>
        <p className="text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
          Problems trying to resolve the conflict between the two major realms
          of Classical physics: Newtonian mechanics
        </p>
      </div>
    </div>
    <div className="flex flex-col items-center gap-[30px] lg:w-full lg:flex-row lg:justify-center">
      <TeamMemberCard
        name="Username"
        profession="Profession"
        image={teamUser1}
      />
      <TeamMemberCard
        name="Username"
        profession="Profession"
        image={teamUser2}
      />
      <TeamMemberCard
        name="Username"
        profession="Profession"
        image={teamUser3}
      />
    </div>
  </div>
</section>
<section className="h-[1444px] w-full bg-[#FAFAFA] lg:h-[479px]">
  <div className="mx-auto flex w-full flex-col items-center pt-[120px] lg:max-w-[1050px] lg:gap-[24px] lg:py-[80px]">
    <div className="flex w-[318px] flex-col items-center gap-[30px] text-center lg:w-[864px]">
      <h2 className="w-[287px] text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252B42] lg:w-auto">
        Big Companies Are Here
      </h2>
      <p className="w-[328px] text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373] lg:w-[547px]">
        Problems trying to resolve the conflict between the two major realms
        of Classical physics: Newtonian mechanics
      </p>
    </div>
    <div className="flex w-[327px] flex-col items-center gap-[60px] py-[50px] lg:hidden">
      <img src={clientMobile1} alt="Hooli" className="h-[50px] w-[149px]" />
      <img src={clientMobile2} alt="Lyft" className="h-[99px] w-[139px]" />
      <img src={clientMobile3} alt="Pied Piper" className="h-[109px] w-[149px]" />
      <img src={clientMobile4} alt="Stripe" className="h-[60px] w-[149px]" />
      <img src={clientMobile5} alt="AWS" className="h-[92px] w-[153px]" />
      <img src={clientMobile6} alt="Reddit" className="h-[142px] w-[149px]" />
    </div>
    <div className="hidden w-full items-center justify-center gap-[30px] py-[50px] lg:flex">
      <div className="flex w-[153px] shrink-0 items-center justify-center">
        <img src={clientDesktop1} alt="Hooli" />
      </div>
      <div className="flex w-[146px] shrink-0 items-center justify-center">
        <img src={clientDesktop2} alt="Lyft" />
      </div>
      <div className="flex w-[152px] shrink-0 items-center justify-center">
        <img src={clientDesktop3} alt="Pied Piper" />
      </div>
      <div className="flex w-[151px] shrink-0 items-center justify-center">
        <img src={clientDesktop4} alt="Stripe" />
      </div>
      <div className="flex w-[151px] shrink-0 items-center justify-center">
        <img src={clientDesktop5} alt="AWS" />
      </div>
      <div className="flex w-[151px] shrink-0 items-center justify-center">
        <img src={clientDesktop6} alt="Reddit" />
      </div>
    </div>
  </div>
</section>
<section className="relative h-[520px] w-full overflow-hidden bg-[#2A7CC7] lg:h-[636px]">
  <img
    src={workWithUsImage}
    alt="Woman wearing a pink sweater"
    className="absolute right-0 top-0 hidden h-[640px] w-[590px] object-cover lg:block"
  />
  <div className="mx-auto flex h-full w-full flex-col items-center px-0 pt-[60px] lg:max-w-[1050px] lg:items-start lg:justify-center lg:py-[112px]">
    <div className="flex w-[272px] flex-col items-center gap-[24px] text-center lg:w-[438px] lg:items-start lg:text-left">
      <p className="text-[16px] font-bold leading-[24px] tracking-[0.1px] text-white">
        WORK WITH US
      </p>
      <h2 className="w-[274px] text-[40px] font-bold leading-[50px] tracking-[0.2px] text-white lg:w-auto">
        Now Let’s grow Yours
      </h2>
      <p className="w-[257px] text-[14px] font-normal leading-[20px] tracking-[0.2px] text-white lg:w-[440px]">
        The gradual accumulation of information about atomic and small-scale
        behavior during the first quarter of the 20th
      </p>
      <button
        type="button"
        className="rounded-[5px] border border-[#FAFAFA] px-[40px] py-[15px] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-[#FAFAFA]"
      >
        Button
      </button>
    </div>
  </div>
</section>
    </main>
  );
}

export default AboutPage;