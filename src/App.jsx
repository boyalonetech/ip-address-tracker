import submit_icon from "./assets/images/icon-arrow.svg";

export default function App() {
  return (
    <section className="font-rubik">
      {/* Search box */}
      <div
        className={`bg-[url(./assets/images/pattern-bg-mobile.png)] bg-cover w-full px-5 py-8 flex flex-col gap-8`}
      >
        <h1 className="text-white text-center text-2xl">IP Address Tracker</h1>

        {/* Search form */}
        <form className="bg-white rounded-lg flex">
          <input
            type="text"
            placeholder="Search for any IP address or domain"
            className="p-2 w-full"
          />

          <button type="submit" className="p-3 bg-black rounded-r-lg">
            <img src={submit_icon} alt="" width={8} height={8} />
          </button>
        </form>

        {/* Search results */}
        <div className="bg-white rounded-lg p-5 text-center grid gap-5 shadow-lg -mb-40">
          {/* ip address */}
          <div>
            <h2 className="text-[8px] font-bold text-gray-500 uppercase">
              IP Address
            </h2>
            <p className="text-xl font-bold">192.212.174.101</p>
          </div>

          {/* location */}
          <div>
            <h2 className="text-[8px] font-bold text-gray-500 uppercase">
              Location
            </h2>
            <p className="text-xl font-bold">Brooklyn, NY 10001</p>
          </div>

          {/* timezone */}
          <div>
            <h2 className="text-[8px] font-bold text-gray-500 uppercase">
              Timezone
            </h2>
            <p className="text-xl font-bold">UTC -05:00</p>
          </div>

          {/* isp */}
          <div>
            <h2 className="text-[8px] font-bold text-gray-500 uppercase">
              ISP
            </h2>
            <p className="text-xl font-bold">SpaceX Starlink</p>
          </div>
        </div>
      </div>

      {/* Map box */}
      <div className="pt-40 px-5">Hello Chinenyenwa responsible</div>
    </section>
  );
}
