import Broodkruimels from "../../components/shared/Broodkruimels";
import LesgeverTabs from "../../components/shared/LesgeverTabs";

export default function LesgeverPage() {
  return (
    <div>
      <Broodkruimels />
      <div>
        <h1>Lesgevers Aqua United</h1>
        <br />
      </div>
      <LesgeverTabs index={0} />
    </div>
  );
}
