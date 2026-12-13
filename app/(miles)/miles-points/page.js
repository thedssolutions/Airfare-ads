import MilesProgress from '@/components/miles/MilesProgress';
import MilesHeader from '@/components/miles/MilesHeader';
import MilesHero from '@/components/miles/MilesHero';
import MilesConcierge from '@/components/miles/MilesConcierge';
import MilesSuggested from '@/components/miles/MilesSuggested';
import MilesTrust from '@/components/miles/MilesTrust';
import MilesPlanner from '@/components/miles/MilesPlanner';
import MilesWays from '@/components/miles/MilesWays';
import MilesProcess from '@/components/miles/MilesProcess';
import MilesChatSteps from '@/components/miles/MilesChatSteps';
import MilesSenior from '@/components/miles/MilesSenior';
import MilesSafety from '@/components/miles/MilesSafety';
import MilesFaq from '@/components/miles/MilesFaq';
import MilesCta from '@/components/miles/MilesCta';
import MilesFooter from '@/components/miles/MilesFooter';
import MilesFloating from '@/components/miles/MilesFloating';
import MilesMobileBar from '@/components/miles/MilesMobileBar';
import OfflineSupport from '@/components/OfflineSupport';
import ChatToast from '@/components/ChatToast';
import BackToTop from '@/components/BackToTop';

export default function MilesPointsPage() {
  return (
    <>
      <MilesProgress />
      <div className="topline">
        <div className="wrap">
          <span>Independent rewards travel assistance</span>
          <span>Patient guidance · Clear information · Your rewards stay yours</span>
        </div>
      </div>
      <MilesHeader />
      <main id="home">
        <MilesHero />
        <MilesConcierge />
        <MilesSuggested />
        <MilesTrust />
        <MilesPlanner />
        <MilesWays />
        <MilesProcess />
        <MilesChatSteps />
        <MilesSenior />
        <MilesSafety />
        <MilesFaq />
        <OfflineSupport />
        <MilesCta />
      </main>
      <MilesFooter />
      <MilesFloating />
      <MilesMobileBar />
      <ChatToast />
      <BackToTop threshold={550} />
    </>
  );
}
