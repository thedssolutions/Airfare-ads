import ReadingProgress from '@/components/ReadingProgress';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import WelcomeChat from '@/components/WelcomeChat';
import ConciergeFeature from '@/components/ConciergeFeature';
import SuggestedQuestions from '@/components/SuggestedQuestions';
import Services from '@/components/Services';
import HowItWorks from '@/components/HowItWorks';
import ChatSteps from '@/components/ChatSteps';
import Details from '@/components/Details';
import TimingAdvisor from '@/components/TimingAdvisor';
import Routes from '@/components/Routes';
import Compare from '@/components/Compare';
import Senior from '@/components/Senior';
import ChatTrust from '@/components/ChatTrust';
import MilesCrosslink from '@/components/MilesCrosslink';
import Faq from '@/components/Faq';
import OfflineSupport from '@/components/OfflineSupport';
import FinalCta from '@/components/FinalCta';
import Footer from '@/components/Footer';
import ChatLaunch from '@/components/ChatLaunch';
import ChatToast from '@/components/ChatToast';
import BackToTop from '@/components/BackToTop';
import MobileBar from '@/components/MobileBar';

export default function Home() {
  return (
    <>
      <ReadingProgress />
      <div className="topline">
        <div className="wrap">
          <span>Independent flight booking assistance</span>
          <span>Thoughtful guidance for every part of your journey</span>
        </div>
      </div>
      <Header />
      <main id="home">
        <Hero />
        <TrustBar />
        <WelcomeChat />
        <ConciergeFeature />
        <SuggestedQuestions />
        <Services />
        <HowItWorks />
        <ChatSteps />
        <Details />
        <TimingAdvisor />
        <Routes />
        <Compare />
        <Senior />
        <ChatTrust />
        <MilesCrosslink />
        <Faq />
        <OfflineSupport />
        <FinalCta />
      </main>
      <Footer />
      <ChatLaunch />
      <ChatToast />
      <BackToTop />
      <MobileBar />
    </>
  );
}
