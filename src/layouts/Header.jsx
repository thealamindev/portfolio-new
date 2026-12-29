import React from "react";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Image from "../components/Image";
import logo from "../assets/logo.png";
import Button from "../components/Button";
import { FcCamera } from "react-icons/fc";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className={"bg-[#1A2235] py-6 border-b-2 border-[#5b5a2e]"}>
      <Container>
        <Flex className={"justify-between"}>
          <div className="flex gap-x-2 items-center">
            <Link to={"/"}>
            <Image imgSrc={logo} />
            </Link>
            <FcCamera className={"text-2xl"}/>
          </div>
          <div className="">
            <ul>
              <Flex
                className={
                  "gap-x-10 font-inter text-[15px] text-[#F1F5F9] font-medium"
                }
              >
                <li><Link to={"/"}>Home</Link></li>
                <li><Link to={"/about"}>About</Link></li>
                <li><Link to={"/skills"}>Skills</Link></li>
                <li>Projects</li>
                <li>Experience</li>
                <li>Contact</li>
              </Flex>
            </ul>
          </div>
          <div className="">
            <Button
              className={
                "font-inter text-[15px] text-[#F1F5F9] font-semibold border-2 border-[#2e3c5b]"
              }
              text={"Download CV"}
            />
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Header;
