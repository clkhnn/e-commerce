import contactBackground from '../assets/contact/contact-background.png';
import contactBackgroundOverlay from '../assets/contact/contact-background-overlay.png';

function ContactPage() {
  return (
    <section className="relative flex h-[468px] w-full flex-col items-center overflow-hidden bg-white md:h-[446px]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={contactBackground}
          alt=""
          className="absolute inset-0 h-full w-full max-w-none object-cover object-center"
        />

        <img
          src={contactBackgroundOverlay}
          alt=""
          className="absolute inset-0 h-full w-full max-w-none object-cover object-center"
        />
      </div>

      <div className="relative z-10 flex w-full max-w-[1050px] justify-center px-4 pt-[112px] md:pt-[160px]">
        <div className="flex w-full max-w-[287px] justify-center md:max-w-[607px]">
          <div className="flex w-full max-w-[287px] flex-col items-center gap-[30px] text-center md:max-w-[447px]">
            <h1 className="w-[218px] whitespace-nowrap text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252B42] md:w-[433px]">
              <span>Questions</span>
              <br className="md:hidden" />
              <span> & Answers</span>
            </h1>

            <p className="w-full text-[14px] font-medium leading-[20px] tracking-[0.2px] text-[#737373]">
              Problems trying to resolve the conflict between the two major
              realms of Classical physics:
            </p>

            <p className="flex h-[24px] w-[96px] items-center justify-center whitespace-nowrap text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23A6F0]">
              CONTACT US
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactPage;
