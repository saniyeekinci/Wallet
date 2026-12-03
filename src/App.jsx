import CategoryChart from "./components/CategoryChart";
import Header from "./components/Header";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import SummaryCards from "./components/SummaryCards";

function App() {
  return (
    <div className="App min-h-screen bg-slate-100">
      <div className="max-w-5xl mx-auto p-4 space-y-4">
        <Header />
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="md:col-span-2"><TransactionForm /></div>
          <div className="md:col-span-3"><TransactionList /></div>
        </div>
        <CategoryChart />
        <SummaryCards />
      </div>
    </div>
  );
}

export default App;
