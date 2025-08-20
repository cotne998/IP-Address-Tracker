import { useContext, useState } from "react";
import { mainContext } from "../App";

export default function Header() {
  const {
    currentIP,
    isp,
    city,
    region,
    timezone,
    country,
    searchIP,
    setSearchIP,
    setCurrentIP,
  } = useContext(mainContext);

  const [errorMessage, setErrorMessage] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const IPRegex =
    /^(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchIP(value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);

    if (!IPRegex.test(searchIP)) {
      setErrorMessage("Invalid IP address");
      return;
    }

    setErrorMessage("");
    setCurrentIP(searchIP);
  };

  return (
    <>
      <header className="bg-[#45409C] relative p-5 flex flex-col items-center gap-5 h-[250px]">
        <h1 className="text-white text-center font-[500] text-[15px] md:text-[18px] xl:text-[24px]">
          IP Address Tracker
        </h1>
        <form
          className="relative flex flex-col gap-2 items-start"
          onSubmit={handleSubmit}>
          <input
            type="text"
            onChange={handleChange}
            placeholder="Search for any IP address or domain"
            className="px-5 py-[5px] text-[12px] md:text-[16px] bg-white rounded-xl md:w-[500px]"
          />

          <button
            className="absolute right-0 cursor-pointer bg-black rounded-xl rounded-tl-none rounded-bl-none h-full px-3"
            type="submit">
            <img src="/assets/icon-forward.svg" alt="forward icon" />
          </button>
        </form>
        {submitted && errorMessage && (
          <span className="font-bold text-white bg-red-500 px-4 py-[4px] text-[12px] rounded-2xl">
            {errorMessage}
          </span>
        )}
        <section className="flex flex-col gap-5 items-center md:items-[unset]  md:grid grid-cols-4 xl:w-[920px]  bg-white py-4 w-[75%] md:w-[unset] md:p-5 rounded-2xl absolute bottom-[-130px] md:bottom-[-20px] shadow-2xl z-10">
          <div className="md:border-r-1 h-full :border-r-[#00000096] px-5 flex flex-col gap-3">
            <h2 className="text-[12px] text-center md:text-start text-[#0000005e] font-bold">
              IP ADDRESS
            </h2>
            <span className="text-[10px] md:text-[16px] font-bold">
              {currentIP}
            </span>
          </div>
          <div className="px-5 md:border-r-1 h-full border-r-[#00000096]">
            <h2 className="text-[12px] text-center md:text-start text-[#0000005e] font-bold">
              LOCATION
            </h2>
            <span className="text-[10px] md:text-[16px] font-bold">
              {city}, {region}, {country}
            </span>
          </div>
          <div className="px-5 md:border-r-1 h-full border-r-[#00000096]">
            <h2 className="text-[12px] text-center md:text-start text-[#0000005e] font-bold">
              TIMEZONE
            </h2>
            <span className="text-[10px] md:text-[16px] font-bold">
              UTC: {timezone}
            </span>
          </div>
          <div className="px-5 h-full">
            <h2 className="text-[12px] text-center md:text-start text-[#0000005e] font-bold">
              ISP
            </h2>
            <span className="text-[10px] md:text-[16px] font-bold">{isp}</span>
          </div>
        </section>
      </header>
    </>
  );
}
