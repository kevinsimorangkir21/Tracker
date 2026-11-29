
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

const formatNumber = (value) =>
  value == null
    ? "—"
    : new Intl.NumberFormat("id-ID").format(value);

export default function useInstansiSync(
  initialData = [],
  interval = 15000
) {
  const [data, setData] = useState(initialData);
  const [notification, setNotification] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState(null);
  const [syncError, setSyncError] = useState(false);

  const previousData = useRef(initialData);

  /* ========================================
     AUTO SYNC
  ======================================== */

  useEffect(() => {
    let active = true;
    let timer;

    const controller = new AbortController();

    async function checkUpdate() {
      if (!active) return;

      setIsSyncing(true);

      try {
        const response = await fetch(
          "/api/instansi",
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Gagal mengambil data.");
        }

        const result = await response.json();

        if (!Array.isArray(result.data)) {
          throw new Error("Format data tidak valid.");
        }

        if (!active) return;

        const latestData = result.data;

        const oldData = previousData.current;

        const oldMap = new Map(
          oldData.map((item) => [item.id, item])
        );

        const newMap = new Map(
          latestData.map((item) => [item.id, item])
        );

        /* ========================================
           DETECT NEW DATA
        ======================================== */

        const added = latestData.filter(
          (item) => !oldMap.has(item.id)
        );

        /* ========================================
           DETECT UPDATED DATA
        ======================================== */

        const updated = latestData.filter((item) => {
          const previous = oldMap.get(item.id);

          return (
            previous &&
            JSON.stringify(previous) !==
              JSON.stringify(item)
          );
        });

        /* ========================================
           DETECT REMOVED DATA
        ======================================== */

        const removed = oldData.filter(
          (item) => !newMap.has(item.id)
        );

        const hasChanges =
          added.length > 0 ||
          updated.length > 0 ||
          removed.length > 0;

        /* ========================================
           CREATE NOTIFICATION
        ======================================== */

        if (hasChanges) {
          let title = "Data Diperbarui";
          const messages = [];

          if (added.length > 0) {
            title = "Data Baru Ditambahkan";

            added.forEach((item) => {
              messages.push(
                `${item.nama} ditambahkan dengan ` +
                `${formatNumber(item.totalKebutuhan)} kebutuhan.`
              );
            });
          }

          if (updated.length > 0) {
            updated.forEach((item) => {
              const previous = oldMap.get(item.id);

              if (
                previous.totalKebutuhan !==
                item.totalKebutuhan
              ) {
                messages.push(
                  `${item.nama}: kebutuhan berubah dari ` +
                  `${formatNumber(previous.totalKebutuhan)} ` +
                  `menjadi ${formatNumber(item.totalKebutuhan)}.`
                );
              } else {
                messages.push(
                  `Data ${item.nama} telah diperbarui.`
                );
              }
            });
          }

          if (removed.length > 0) {
            removed.forEach((item) => {
              messages.push(
                `${item.nama} dihapus dari daftar instansi.`
              );
            });
          }

          /* ========================================
             UPDATE STATE
          ======================================== */

          previousData.current = latestData;

          setData(latestData);

          setNotification({
            id: Date.now(),
            title,
            message: messages.join("\n"),
            type: "success",
          });
        }

        setLastSync(new Date());
        setSyncError(false);
      } catch (error) {
        if (!active || error.name === "AbortError") {
          return;
        }

        console.error(
          "Gagal sinkronisasi instansi:",
          error
        );

        setSyncError(true);
      } finally {
        if (active) {
          setIsSyncing(false);

          timer = setTimeout(
            checkUpdate,
            interval
          );
        }
      }
    }

    checkUpdate();

    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [interval]);

  /* ========================================
     AUTO CLOSE NOTIFICATION
  ======================================== */

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null);
    }, 6000);

    return () => clearTimeout(timer);
  }, [notification]);

  return {
    data,
    notification,
    setNotification,
    isSyncing,
    lastSync,
    syncError,
  };
}
