"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Input, Drawer, Divider, Modal } from "antd";
import {
    UserOutlined,
    SearchOutlined,
    HomeOutlined,
    MenuOutlined,
    CloseOutlined,
} from "@ant-design/icons";

export default function Header() {
    const [searchVisible, setSearchVisible] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Theo dõi kích thước màn hình
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const menuItems = [
        "TIN MỚI NHẤT",
        "KINH DOANH",
        "THỜI SỰ",
        "SỨC KHỎE",
        "BẤT ĐỘNG SẢN",
        "ĐỜI SỐNG",
        "THỂ THAO",
        "GIẢI TRÍ",
    ];

    return (
        <header className="sticky top-0 z-50 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.05)] border-b border-gray-100">
            {/* --- Thanh trên cùng --- */}
            <div className="flex justify-between items-center px-4 md:px-12 py-3 text-gray-700 bg-white">
                {/* Logo + Info */}
                <div className="flex items-center gap-4 md:gap-8">
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/logo-pc.png"
                            alt="Logo"
                            width={120}
                            height={40}
                            className="object-contain"
                        />
                    </Link>

                    <div className="hidden lg:flex items-center text-gray-500 text-sm">
                        <span>Hà Nội</span>
                        <span className="mx-2 text-gray-300">|</span>
                        <span>Thứ 2, 20/10/2025</span>
                        <span className="mx-2 text-gray-300">|</span>
                        <span className="flex items-center gap-1">
                            <span className="text-sky-500 text-lg">☁</span>30°C
                        </span>
                    </div>
                </div>

                {/* Menu phụ + Icons */}
                <div className="flex items-center gap-4 md:gap-6">
                    <div className="hidden md:flex items-center gap-4 text-sm text-gray-600">
                        {["Fica", "DTiNews", "Nội vụ & Xã hội"].map((text) => (
                            <span
                                key={text}
                                className="cursor-pointer hover:text-green-600 transition"
                            >
                                {text}
                            </span>
                        ))}
                    </div>

                    <Link href="/login" className="hover:scale-110 transition-transform">
                        <UserOutlined className="text-lg text-gray-600 hover:text-green-600" />
                    </Link>

                    <SearchOutlined
                        className="text-lg cursor-pointer text-gray-600 hover:text-green-600 hover:scale-110 transition-transform"
                        onClick={() => setSearchVisible(true)}
                    />

                    {/* Menu mobile */}
                    <div className="md:hidden">
                        <MenuOutlined
                            className="text-xl cursor-pointer text-gray-700 hover:text-green-600 transition"
                            onClick={() => setMenuOpen(true)}
                        />
                    </div>
                </div>
            </div>

            {/* --- Menu chính (Desktop) --- */}
            <nav className="hidden md:flex justify-center items-center px-6 py-3 bg-white font-semibold text-gray-700 border-t border-gray-100">
                <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap scrollbar-hide">
                    <Link
                        href="/"
                        className="flex justify-center items-center w-9 h-9 bg-green-50 rounded-full hover:bg-green-100 transition"
                    >
                        <HomeOutlined className="text-green-600 text-lg" />
                    </Link>

                    {menuItems.map((item, i) => (
                        <Link
                            key={i}
                            href="#"
                            className="relative text-gray-700 hover:text-green-600 transition group"
                        >
                            {item}
                            <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-green-600 transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    ))}
                </div>
            </nav>

            {/* --- Drawer Menu Mobile --- */}
            <Drawer
                title={
                    <div className="flex justify-between items-center w-full">
                        <Image src="/logo-pc.png" alt="Logo" width={90} height={35} />
                        <CloseOutlined
                            onClick={() => setMenuOpen(false)}
                            className="text-gray-600 text-lg cursor-pointer hover:text-green-600"
                        />
                    </div>
                }
                placement="right"
                onClose={() => setMenuOpen(false)}
                open={menuOpen}
                width={280}
                closeIcon={false}
            >
                <div className="flex flex-col gap-4 mt-4 text-gray-700 font-medium">
                    <Link
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 hover:text-green-600"
                    >
                        <HomeOutlined /> Trang chủ
                    </Link>

                    {menuItems.map((item, i) => (
                        <Link
                            key={i}
                            href="#"
                            onClick={() => setMenuOpen(false)}
                            className="hover:text-green-600 transition"
                        >
                            {item}
                        </Link>
                    ))}

                    <Divider className="my-3" />
                    <Link
                        href="/login"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 hover:text-green-600"
                    >
                        <UserOutlined /> Tài khoản
                    </Link>
                </div>
            </Drawer>

            {/* --- Overlay Search --- */}
            {isMobile ? (
                // --- Mobile search (full màn hình)
                <Drawer
                    placement="top"
                    closable={false}
                    height="100%"
                    open={searchVisible}
                    onClose={() => setSearchVisible(false)}
                    style={{ padding: "24px" }}
                    styles={{
                        mask: { backgroundColor: "rgba(0,0,0,0.7)" },
                        content: { backgroundColor: "#fff" },
                    }}
                >
                    <div className="flex flex-col h-full justify-start">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-semibold text-gray-800">
                                Tìm kiếm bài viết
                            </h3>
                            <CloseOutlined
                                onClick={() => setSearchVisible(false)}
                                className="text-gray-500 text-lg cursor-pointer hover:text-red-500 transition"
                            />
                        </div>

                        <div className="flex items-center w-full border border-gray-300 rounded-lg overflow-hidden mb-4">
                            <Input
                                placeholder="Nhập từ khóa..."
                                className="border-none focus:ring-0 py-2"
                                prefix={<SearchOutlined className="text-gray-500 mr-2" />}
                            />
                            <button
                                className="bg-green-600 text-white px-5 py-[7px] hover:bg-green-700 transition"
                                onClick={() => setSearchVisible(false)}
                            >
                                Tìm
                            </button>
                        </div>

                        <p className="text-gray-500 text-sm">
                            Gợi ý: “Sức khỏe”, “Bất động sản”, “Đời sống”...
                        </p>
                    </div>
                </Drawer>
            ) : (
                // --- Desktop search modal
                <Modal
                    open={searchVisible}
                    footer={null}
                    closable={false}
                    centered
                    width={600}
                    onCancel={() => setSearchVisible(false)}
                    styles={{
                        body: {
                            background: "white",
                            borderRadius: "12px",
                            padding: "24px",
                        },
                        mask: { backgroundColor: "rgba(0,0,0,0.6)" },
                    }}
                >
                    <div className="flex flex-col items-center gap-4">
                        <h3 className="text-lg font-semibold text-gray-700">
                            Tìm kiếm bài viết
                        </h3>
                        <div className="flex w-full border border-gray-300 rounded-lg overflow-hidden shadow-sm">
                            <Input
                                placeholder="Nhập từ khóa tìm kiếm..."
                                className="border-none focus:ring-0 py-2"
                                prefix={<SearchOutlined className="text-gray-500 mr-2" />}
                            />
                            <button
                                className="bg-green-600 text-white px-5 py-[7px] hover:bg-green-700 transition"
                                onClick={() => setSearchVisible(false)}
                            >
                                Tìm kiếm
                            </button>
                        </div>
                        <button
                            onClick={() => setSearchVisible(false)}
                            className="text-gray-400 hover:text-red-500 transition mt-2 flex items-center gap-1"
                        >
                            <CloseOutlined /> Đóng
                        </button>
                    </div>
                </Modal>
            )}
        </header>
    );
}
