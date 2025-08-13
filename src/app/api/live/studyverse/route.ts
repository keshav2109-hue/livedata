export async function GET() {
import { NextResponse } from 'next/server';

function getDailyClassTimes(now: Date, hours: number, minutes: number, durationMinutes: number) {
  const startTime = new Date(now);
  startTime.setHours(hours, minutes, 0, 0);

  const endTime = new Date(startTime.getTime() + durationMinutes * 60000);

  return { startTime, endTime };
}

export async function GET() {
  const now = new Date();
  const data = {
    '1': { // Science
      pageTitle: "11th Science",
      class1Subject: "Mathematics",
      class2Subject: "",
      classTimeLabel: "5:00 PM - 6:30 PM",
      classTimeLabel2: "8:00 PM - 9:30 PM",
      class1LiveStreamUrl: 'https://d133w6ldrek1er.cloudfront.net/out/v1/49856fa811d3403facbfba24d0db04ab/index_4.m3u8',
      class2LiveStreamUrl: '',
      class1Visible: true,
      class2Visible: true,
      class1Times: getDailyClassTimes(now, 17, 0, 90), // 5:00 PM for 1.5h
      class2Times: getDailyClassTimes(now, 20, 0, 90),// 8:00 PM for 1.5h
    },
    '2': { // Commerce
      pageTitle: "11th Commerce",
      class1Subject: "Mathematics",
      class2Subject: "Business Studies",
      classTimeLabel: "5:00 PM - 6:30 PM",
      classTimeLabel2: "8:00 PM - 9:30 PM",
      class1LiveStreamUrl: 'https://d133w6ldrek1er.cloudfront.net/out/v1/49856fa811d3403facbfba24d0db04ab/index_4.m3u8',
      class2LiveStreamUrl: 'https://d133w6ldrek1er.cloudfront.net/out/v1/4882f3a454494165b396de72e412d7aa/index_4.m3u8',
      class1Visible: true,
      class2Visible: true,
      class1Times: getDailyClassTimes(now, 17, 0, 90),
      class2Times: getDailyClassTimes(now, 20, 0, 90),
    },
    '3': { // Aarambh (Class 10)
      pageTitle: "10th Aarambh",
      class1Subject: "Social Science",
      class2Subject: "Mathematics",
      classTimeLabel: "5:00 PM - 6:30 PM",
      classTimeLabel2: "8:00 PM - 9:30 PM",
      class1LiveStreamUrl: 'https://dga9kme080o0w.cloudfront.net/out/v1/90ab1354cfcd4c5b83cf78a87d96041e/index_4.m3u8',
      class2LiveStreamUrl: 'https://dga9kme080o0w.cloudfront.net/out/v1/5c7cfedca3df4fc99ea383b5f2e6a7a8/index_4.m3u8',
      class1Visible: true,
      class2Visible: true,
      class1Times: getDailyClassTimes(now, 17, 0, 90),
      class2Times: getDailyClassTimes(now, 20, 0, 90),
    },
    '4': { // Aarambh (Class 9)
      pageTitle: "9th Aarambh",
      class1Subject: "Science",
      class2Subject: "Social Science",
      classTimeLabel: "5:00 PM - 6:30 PM",
      classTimeLabel2: "8:00 PM - 9:30 PM",
      class1LiveStreamUrl: 'https://d133w6ldrek1er.cloudfront.net/out/v1/f15d86916b1f404baeb09967b920d86a/index_4.m3u8',
      class2LiveStreamUrl: 'https://dga9kme080o0w.cloudfront.net/out/v1/90ab1354cfcd4c5b83cf78a87d96041e/index_4.m3u8',
      class1Visible: true,
      class2Visible: true,
      class1Times: getDailyClassTimes(now, 17, 0, 90),
      class2Times: getDailyClassTimes(now, 20, 0, 90),
    }
  };
  return NextResponse.json(data);
}
