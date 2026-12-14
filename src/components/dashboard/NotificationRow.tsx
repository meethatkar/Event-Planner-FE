import Image from "next/image";
import type { NotificationItem, NotificationKind } from "@/types/dashboard";

interface NotificationRowProps {
  notification: NotificationItem;
  onMarkRead?: (notificationId: string) => void;
}

interface NotificationStyle {
  iconSrc: string;
  iconBgClass: string;
  unreadBorderClass: string;
}

const NOTIFICATION_STYLES: Record<NotificationKind, NotificationStyle> = {
  PROMOTION: {
    iconSrc: "/icons/bolt.svg",
    iconBgClass: "bg-success-container",
    unreadBorderClass: "border-primary/30",
  },
  QUEUE_MOVE: {
    iconSrc: "/icons/trending-up.svg",
    iconBgClass: "bg-secondary-container",
    unreadBorderClass: "border-secondary/30",
  },
  BOOKING_CONFIRMED: {
    iconSrc: "/icons/ticket-muted.svg",
    iconBgClass: "bg-background",
    unreadBorderClass: "border-outline",
  },
};

/** Pure presentational notification item with unread indicator and kind styling. */
export function NotificationRow({
  notification,
  onMarkRead,
}: NotificationRowProps) {
  const style = NOTIFICATION_STYLES[notification.kind];
  const borderClass = notification.isUnread
    ? style.unreadBorderClass
    : "border-outline";

  return (
    <article
      onClick={
        notification.isUnread && onMarkRead
          ? () => onMarkRead(notification.id)
          : undefined
      }
      className={`bg-surface border ${borderClass} rounded-md p-4 flex items-start justify-between gap-4 ${
        notification.isUnread && onMarkRead ? "cursor-pointer hover:bg-background/40" : ""
      }`.trim()}
    >
      <div className="flex items-start gap-3">
        <span
          className={`inline-flex items-center justify-center w-9 h-9 rounded-full ${style.iconBgClass} shrink-0`}
        >
          <Image
            unoptimized
            src={style.iconSrc}
            alt=""
            width={18}
            height={18}
          />
        </span>

        <div className="flex flex-col gap-1">
          <p
            className={`font-body text-body-sm text-on-surface ${
              notification.isUnread ? "font-semibold" : ""
            }`}
          >
            {notification.title}
            {notification.kind === "BOOKING_CONFIRMED" &&
              notification.ticketCode && (
                <>
                  {" "}
                  (<span className="font-mono">{notification.ticketCode}</span>)
                </>
              )}
          </p>

          {notification.kind !== "BOOKING_CONFIRMED" && (
            <p className="font-body text-body-sm text-on-surface-variant">
              {notification.description}
            </p>
          )}

          <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
            {notification.timestampLabel}
          </span>
        </div>
      </div>

      {notification.isUnread && (
        <span
          aria-label="Unread"
          className="w-2.5 h-2.5 rounded-full bg-primary shrink-0 mt-1.5"
        />
      )}
    </article>
  );
}

