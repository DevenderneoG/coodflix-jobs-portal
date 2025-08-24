import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const pathname = usePathname();
  const trigger = useRef(null);
  const sidebar = useRef(null);

  let storedSidebarExpanded = "true";
  const [sidebarExpanded, setSidebarExpanded] = useState(
    storedSidebarExpanded === null ? false : storedSidebarExpanded === "true"
  );

  // Close on click outside
  useEffect(() => {
    const clickHandler = ({ target }) => {
      if (!sidebar.current || !trigger.current) return;
      if (
        !sidebarOpen ||
        sidebar.current.contains(target) ||
        trigger.current.contains(target)
      )
        return;
      setSidebarOpen(false);
    };
    document.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
  });

  // Close on ESC key
  useEffect(() => {
    const keyHandler = ({ keyCode }) => {
      if (!sidebarOpen || keyCode !== 27) return;
      setSidebarOpen(false);
    };
    document.addEventListener("keydown", keyHandler);
    return () => document.removeEventListener("keydown", keyHandler);
  });

  // Store sidebar state
  useEffect(() => {
    localStorage.setItem("sidebar-expanded", sidebarExpanded.toString());
    if (sidebarExpanded) {
      document.querySelector("body")?.classList.add("sidebar-expanded");
    } else {
      document.querySelector("body")?.classList.remove("sidebar-expanded");
    }
  }, [sidebarExpanded]);

  return (
    <aside
      ref={sidebar}
      className={`absolute left-0 top-0 z-9999 flex h-screen w-72.5 flex-col overflow-y-hidden bg-black duration-300 ease-linear dark:bg-boxdark lg:static lg:translate-x-0 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* SIDEBAR HEADER */}
      <div className="flex items-center justify-between gap-2 px-6 py-5.5 lg:py-6.5">
        <Link href="/">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="176"
            height="34"
            viewBox="0 0 220 34"
            fill="none"
          >
            <path
              d="M81.5145 31.052C78.9788 31.052 76.7265 30.4778 74.7577 29.3293C72.7888 28.1808 71.2488 26.5214 70.1375 24.3512C69.0263 22.1884 68.4707 19.5931 68.4707 16.5652C68.4707 13.6119 69.0077 11.0464 70.0816 8.86868C71.1481 6.69098 72.6732 5.00178 74.657 3.80107C76.6408 2.60036 78.9639 2 81.6263 2C85.2583 2 88.0848 2.89494 90.1059 4.68482C92.127 6.46725 93.4247 9.01783 93.9989 12.3366L87.8126 12.5715C87.4994 10.8189 86.8207 9.45412 85.7766 8.47714C84.7325 7.50016 83.3491 7.01167 81.6263 7.01167C80.1348 7.01167 78.8707 7.40321 77.834 8.18628C76.7899 8.96936 75.9919 10.0768 75.4401 11.5088C74.8882 12.9481 74.6122 14.6336 74.6122 16.5652C74.6122 18.5191 74.8956 20.2083 75.4624 21.6328C76.0218 23.0572 76.8235 24.1461 77.8676 24.8993C78.9117 25.66 80.1534 26.0404 81.5928 26.0404C83.4722 26.0404 84.9264 25.5109 85.9556 24.4518C86.9848 23.3928 87.6299 21.9274 87.8909 20.0554L94.122 20.2792C93.7565 22.5538 93.0368 24.4854 91.9629 26.0739C90.8964 27.6699 89.4944 28.9004 87.7567 29.7656C86.019 30.6232 83.9383 31.052 81.5145 31.052ZM106.137 30.8954C103.996 30.8954 102.128 30.4442 100.532 29.5418C98.9435 28.6394 97.7055 27.3679 96.818 25.7271C95.9305 24.079 95.4868 22.1474 95.4868 19.9324C95.4868 17.71 95.9305 15.7858 96.818 14.16C97.7055 12.5267 98.9435 11.2515 100.532 10.3341C102.128 9.42429 103.996 8.96936 106.137 8.96936C108.277 8.96936 110.145 9.42429 111.741 10.3341C113.33 11.2515 114.568 12.5267 115.455 14.16C116.343 15.7858 116.786 17.71 116.786 19.9324C116.786 22.1474 116.343 24.079 115.455 25.7271C114.568 27.3679 113.33 28.6394 111.741 29.5418C110.145 30.4442 108.277 30.8954 106.137 30.8954ZM106.137 26.3872C107.598 26.3872 108.736 25.8204 109.549 24.6868C110.354 23.5532 110.757 21.9684 110.757 19.9324C110.757 17.8964 110.354 16.3116 109.549 15.178C108.736 14.037 107.598 13.4664 106.137 13.4664C104.675 13.4664 103.537 14.037 102.725 15.178C101.919 16.3116 101.516 17.8964 101.516 19.9324C101.516 21.9684 101.919 23.5532 102.725 24.6868C103.537 25.8204 104.675 26.3872 106.137 26.3872ZM126.731 30.8954C124.956 30.8954 123.424 30.4442 122.134 29.5418C120.836 28.6394 119.844 27.3753 119.158 25.7495C118.464 24.1162 118.118 22.1772 118.118 19.9324C118.118 17.6876 118.472 15.7485 119.18 14.1153C119.881 12.482 120.877 11.2179 122.167 10.323C123.457 9.42056 124.979 8.96936 126.731 8.96936C128.223 8.96936 129.509 9.27513 130.591 9.88667C131.672 10.4982 132.489 11.341 133.041 12.4149V2.62646H138.914V30.4256H133.309L133.197 27.3268C132.623 28.453 131.765 29.3293 130.624 29.9557C129.491 30.5822 128.193 30.8954 126.731 30.8954ZM128.656 26.3872C129.588 26.3872 130.382 26.141 131.038 25.6488C131.695 25.1492 132.191 24.4257 132.526 23.4786C132.869 22.524 133.041 21.3419 133.041 19.9324C133.041 18.493 132.869 17.2998 132.526 16.3526C132.191 15.398 131.695 14.6783 131.038 14.1936C130.382 13.7088 129.588 13.4664 128.656 13.4664C127.268 13.4664 126.172 14.0482 125.367 15.2116C124.554 16.375 124.147 17.9486 124.147 19.9324C124.147 21.8863 124.557 23.4525 125.378 24.6308C126.206 25.8017 127.298 26.3872 128.656 26.3872ZM151.946 30.8954C149.806 30.8954 147.945 30.4442 146.364 29.5418C144.791 28.6394 143.564 27.3679 142.684 25.7271C141.811 24.079 141.375 22.1474 141.375 19.9324C141.375 17.71 141.811 15.7858 142.684 14.16C143.564 12.5267 144.787 11.2515 146.353 10.3341C147.919 9.42429 149.772 8.96936 151.913 8.96936C154.001 8.96936 155.813 9.42429 157.35 10.3341C158.893 11.2515 160.087 12.5566 160.929 14.2495C161.78 15.9499 162.205 17.9747 162.205 20.3239V21.4985H147.449C147.524 23.1691 147.971 24.4071 148.792 25.2125C149.62 26.0255 150.712 26.4319 152.069 26.4319C153.061 26.4319 153.889 26.2231 154.553 25.8054C155.217 25.3878 155.694 24.7502 155.985 23.8925L161.891 24.2393C161.347 26.3275 160.187 27.957 158.412 29.1279C156.637 30.3063 154.482 30.8954 151.946 30.8954ZM147.449 17.8964H156.175C156.1 16.3526 155.675 15.2041 154.9 14.4509C154.132 13.6902 153.136 13.3098 151.913 13.3098C150.682 13.3098 149.668 13.7088 148.87 14.5068C148.079 15.3048 147.606 16.4347 147.449 17.8964ZM171.993 30.4256H166.12V9.15953C166.12 7.07133 166.683 5.46044 167.809 4.32685C168.928 3.19326 170.677 2.62646 173.056 2.62646H177.519V7.01167H174.309C173.496 7.01167 172.907 7.21303 172.541 7.61576C172.176 8.01848 171.993 8.6263 171.993 9.4392V30.4256ZM177.206 14.6075H163.066V10.2223H177.206V14.6075ZM188.561 30.4256H185.07C183.348 30.4256 182.005 29.993 181.043 29.1279C180.074 28.2703 179.589 26.8756 179.589 24.9441V2.62646H185.462V24.3176C185.462 24.9441 185.607 25.3878 185.898 25.6488C186.182 25.9099 186.599 26.0404 187.151 26.0404H188.561V30.4256ZM196.235 30.4256H190.362V9.4392H196.235V30.4256ZM196.313 6.85506H190.239V2.15661H196.313V6.85506ZM203.786 30.4256H197.443L204.927 19.7758L197.644 9.4392H203.864L208.372 16.1736L212.713 9.4392H219.101L211.852 19.8205L219.291 30.4256H213.071L208.451 23.2996L203.786 30.4256Z"
              fill="white"
            />
            <path
              d="M10.8793 16.7439L20.5919 5.47276L14.5494 0.262695L0.326173 16.7679L14.5601 33.1427L20.5813 27.9087L10.8793 16.7439Z"
              fill="url(#paint0_linear_549_467)"
            />
            <path
              d="M51.9918 16.7439L42.2792 5.47276L48.3216 0.262695L62.5449 16.7679L48.311 33.1427L42.2898 27.9087L51.9918 16.7439Z"
              fill="url(#paint1_linear_549_467)"
            />
            <rect
              x="30.5059"
              width="7"
              height="32"
              transform="rotate(9.28583 30.5059 0)"
              fill="url(#paint2_linear_549_467)"
            />
            <defs>
              <linearGradient
                id="paint0_linear_549_467"
                x1="14.1089"
                y1="0.262695"
                x2="14.1089"
                y2="33.1427"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#8930FD" />
                <stop offset="1" stopColor="#49CCF9" />
              </linearGradient>
              <linearGradient
                id="paint1_linear_549_467"
                x1="48.7622"
                y1="0.262695"
                x2="48.7622"
                y2="33.1427"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#FF02F0" />
                <stop offset="1" stopColor="#FFC800" />
              </linearGradient>
              <linearGradient
                id="paint2_linear_549_467"
                x1="34.0059"
                y1="0"
                x2="34.0059"
                y2="32"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#FF02F0" />
                <stop offset="1" stopColor="#FFC800" />
              </linearGradient>
            </defs>
          </svg>
        </Link>

        <button
          ref={trigger}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-controls="sidebar"
          aria-expanded={sidebarOpen}
          className="block lg:hidden"
        >
          <svg
            className="fill-current"
            width="20"
            height="18"
            viewBox="0 0 20 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19 8.175H2.98748L9.36248 1.6875C9.69998 1.35 9.69998 0.825 9.36248 0.4875C9.02498 0.15 8.49998 0.15 8.16248 0.4875L0.399976 8.3625C0.0624756 8.7 0.0624756 9.225 0.399976 9.5625L8.16248 17.4375C8.31248 17.5875 8.53748 17.7 8.76248 17.7C8.98748 17.7 9.17498 17.625 9.36248 17.475C9.69998 17.1375 9.69998 16.6125 9.36248 16.275L3.02498 9.8625H19C19.45 9.8625 19.825 9.4875 19.825 9.0375C19.825 8.55 19.45 8.175 19 8.175Z"
              fill=""
            />
          </svg>
        </button>
      </div>

      {/* SIDEBAR MENU */}
      <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
        <nav className="mt-5 py-4 px-4 lg:mt-9 lg:px-6">
          <div>
            <ul className="mb-6 flex flex-col gap-1.5">
              <li className="">
                <Link
                  className="group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-[#dee4ee] duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 false"
                  href="/"
                >
                  Job Postings
                </Link>
              </li>
              <li className="">
                <Link
                  className="group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-[#dee4ee] duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 false"
                  href="/addjob"
                >
                  Post a Job
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
