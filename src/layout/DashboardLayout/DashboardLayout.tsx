import Button from "@/components/Button/Button";
import React from "react";
import { ReactComponent as CoinICon } from "@/assets/images/coin.svg";
import { ReactComponent as DiamondIcon } from "@/assets/images/diamond.svg";
import { ReactComponent as EnvelopeIcon } from "@/assets/images/envelope.svg";

import "./DashboardLayout.scss";
import AppLogo from "@/assets/images/app-logo.png";
import { ReactComponent as MenuIcon } from "@/assets/images/menu-filled.svg";
import { Outlet } from "react-router-dom";

const DashboardLayout = ({ children }: { children?: React.ReactNode }) => {
  const menuItems = [
    {
      label: "item 1",
      icon: <CoinICon />,
    },
    {
      label: "item 2",
      icon: <DiamondIcon />,
    },
    {
      label: "item 3",
      icon: <EnvelopeIcon />,
    },
  ];
  return (
    <div className="dashboard-layout">
      <div className="dashboard-layout-container">
        <header>
          <div className="dashboard-layout-header">
            <div className="logo-wrapper">
              <img src={AppLogo} alt="logo" />
            </div>

            <div className="action-button desktop-menu">
              {menuItems?.map((item) => (
                <Button icon={item.icon} type="icon" size="inline">
                  {item.label}
                </Button>
              ))}
            </div>

            <div className="mobile-menu">
              <div className="mobile-menu-wrapper">
                <MenuIcon className="menu-icon" />

                <div className="menu-dropdown">
                  {menuItems?.map((item) => (
                    <Button icon={item.icon} type="icon" size="inline">
                      {item.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
