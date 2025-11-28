"use client";

interface Props {
    text: string
    year: string
    dotClassName?: string
}

export const TimelineItem: React.FC<Props> = ({dotClassName, text, year}) => {
    return (
        <div className="relative">
            <div
                className={`absolute -left-[13px] top-1 w-6 h-6 rounded-full bg-gradient-to-br ${dotClassName ?? 'from-candy-pink to-candy-green'} shadow-md`}></div>
            <h3 className="text-xl font-semibold text-candy-brown">{year}</h3>
            <p className="text-candy-brown/70 mt-1">
                {text}
            </p>
        </div>
    );
}