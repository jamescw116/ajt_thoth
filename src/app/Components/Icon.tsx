const Icons = {
    cross: "M12 2.5v19M4.5 9h15M12 5.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7"
    , back: "M15 5l-7 7 7 7"
    , on: "M9 5l7 7-7 7"
    , down: "M6 9l6 6 6-6"
    , close: "M6 6l12 12M18 6L6 18"
    , shuffle: "M3 7h3.5c5 0 6 10 11 10H21M3 17h3.5c1.8 0 3-1.3 4-3M13.5 10c1-1.7 2.2-3 4-3H21M18 4l3 3-3 3M18 14l3 3-3 3"
    , share: "M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"
    , copy: "M9 9h11v11H9zM5 15H4V4h11v1"
    , done: "M5 12.5l4.5 4.5L19 7.5"
    , sun: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M18.4 5.6l-1.1 1.1M6.7 17.3l-1.1 1.1"
    , moon: "M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"
    , screen: "M3 5h18v11H3zM9 20h6M12 16v4"
};

const Icon: React.FC<{ name: keyof typeof Icons }> = ({ name }) => (
    <svg className="thoth-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
        strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    >
        <path d={Icons[name]} />
    </svg>
);

export default Icon;
