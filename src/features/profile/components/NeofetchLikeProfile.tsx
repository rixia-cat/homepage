"use client";
import Link from "next/link";
import { zeroWidthSpace } from "@/consts/texts";
import { calcAboutBirthUptime, domain, logoAsciiArt, name } from "@/features/profile/consts/profile";
import dayjs from "@/util/dayjs";

type ProfileDetailData = {
  title: string;
  value: string;
  type: "text" | "link";
};

export default function NeofetchLikeProfile() {
  const getAboutBirthUptimeStr = (): string => {
    const uptime = calcAboutBirthUptime(dayjs());
    return `(about) ${uptime.year} years , ${uptime.month} months `;
  };
  const detailDataset: ProfileDetailData[] = [
    {
      title: "Name (ja_JP)",
      value: "りーしゃ",
      type: "text",
    },
    {
      title: "Job",
      value: "Software Engineer",
      type: "text",
    },
    {
      title: "Uptime",
      value: getAboutBirthUptimeStr(),
      type: "text",
    },
    {
      title: "More",
      value: "/about",
      type: "link",
    },
  ];
  return (
    <div className="flex flex-col flex-nowrap overflow-hidden rounded-xl border border-white/10 bg-[#050711] text-gray-200 shadow-card">
      {/* タイトルバー */}
      <div className="border-white/10 border-b bg-[#18283d] px-3 py-2">
        <div className="flex flex-row flex-nowrap items-center justify-between">
          <h2 className="flex flex-row flex-nowrap">
            <span className="text-gray-300 text-xs tracking-wide">Profile</span>
          </h2>
          <div className="flex flex-row flex-nowrap justify-end">
            <div className="mr-1 size-2 rounded-full bg-green-500" />
            <div className="mr-1 size-2 rounded-full bg-yellow-500" />
            <div className="mr-1 size-2 rounded-full bg-red-500" />
          </div>
        </div>
      </div>
      {/* ターミナル表示部分 */}
      <div className="flex flex-col flex-nowrap overflow-hidden">
        <div className="flex flex-row flex-nowrap px-3 pt-3">
          <p className="text-xs sm:text-sm">
            <span className="text-cyan-300">
              {name}
              {zeroWidthSpace}@{zeroWidthSpace}
              {domain}: ${" "}
            </span>
            rixia-fetch --all
          </p>
        </div>
        <div className="flex flex-col bg-[#050711] px-3 pt-3 pb-5 sm:flex-row sm:flex-nowrap">
          {/* ロゴセクション */}
          <figure className="mb-4 flex w-full shrink-0 flex-col flex-nowrap items-center justify-center sm:mb-0 sm:w-auto sm:pr-1">
            <pre
              className="text-[5px] text-gray-100 leading-[1.2] sm:text-[6px]"
              role="img"
              aria-label="サイトロゴのアスキーアート"
              style={{ fontFamily: 'Menlo, Monaco, "Courier New", Consolas, monospace' }}
            >
              {logoAsciiArt.map((line, index) => {
                return (
                  // biome-ignore lint/suspicious/noArrayIndexKey: ASCII-art lines have no stable content identifier.
                  <span key={index} className="block whitespace-pre-wrap">
                    {line}
                  </span>
                );
              })}
            </pre>
          </figure>
          {/* 詳細セクション */}
          <div className="flex min-w-0 flex-1 flex-col flex-nowrap align-top font-medium text-xs sm:pl-4 sm:text-sm">
            <p>
              <span className="text-cyan-300">{name}</span>
              {zeroWidthSpace}@{zeroWidthSpace}
              <span className="text-cyan-300">{domain}</span>
            </p>
            <p>-------------------</p>
            {detailDataset.map((data) => {
              return (
                <p key={data.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 leading-6">
                  <span className="text-cyan-300">{data.title}:</span>
                  {data.type === "link" ? (
                    <Link href={data.value} className="min-w-0 break-words underline">
                      {data.value}
                    </Link>
                  ) : (
                    <span className="min-w-0 break-words">{data.value}</span>
                  )}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
