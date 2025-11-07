import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface EventProps {
  title: string;
  image: string | StaticImageData;
  slug: string;
  location: string;
  date: string;
  time: string;
}

function EventCard({ event }: { event: EventProps }) {
  const { title, image, location, date, time } = event;
  return (
    <Link href={""} id="event-card">
      <Image
        src={image}
        alt={`${title} image`}
        width={410}
        height={300}
        className="poster"
      />
      <div className="flex flex-row gap-2">
        <Image src={"/icons/pin.svg"} alt="location" width={14} height={14} />
        <p>{location}</p>
      </div>
      <p className="title">{title}</p>
      <div className="datetime">
        <div className="flex">
          <Image
            src={"/icons/calendar.svg"}
            alt="date"
            width={14}
            height={14}
          />
          <p>{date}</p>
        </div>
        <div className="flex">
          <Image
            src={"/icons/clock.svg"}
            alt="date"
            width={14}
            height={14}
          />
          <p>{time}</p>
        </div>
      </div>
    </Link>
  );
}

export default EventCard;
