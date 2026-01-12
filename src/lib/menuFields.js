const numberField = (key, label, options = {}) => ({
  key,
  label,
  type: "number",
  ...options,
});

export const menuFieldSections = [
  {
    title: "General Information",
    columns: "md:grid-cols-2",
    fields: [
      { key: "kode", label: "Kode" },
      { key: "nama", label: "Nama" },
      { key: "kdkel", label: "Kelompok" },
      { key: "stn", label: "Satuan" },
    ],
  },
  {
    title: "Selling Prices",
    columns: "md:grid-cols-3",
    fields: [
      numberField("hjual1", "Harga Jual 1"),
      numberField("hjual2", "Harga Jual 2"),
      numberField("hjual3", "Harga Jual 3"),
    ],
  },
  {
    title: "Internal Prices",
    columns: "md:grid-cols-5",
    fields: [
      numberField("price1", "Price 1"),
      numberField("price2", "Price 2"),
      numberField("price3", "Price 3"),
      numberField("price4", "Price 4"),
      numberField("price5", "Price 5"),
    ],
  },
  {
    title: "Tax & Discount",
    columns: "md:grid-cols-3",
    fields: [
      numberField("pb1", "PB1"),
      numberField("srv", "Service"),
      numberField("disc", "Discount"),
      numberField("npb1", "Net PB1"),
      numberField("nsrv", "Net Service"),
      numberField("ndisc", "Net Discount"),
    ],
  },
  {
    title: "Printers",
    columns: "md:grid-cols-3",
    fields: [
      { key: "prn1", label: "Printer 1" },
      { key: "prn2", label: "Printer 2" },
      { key: "prn3", label: "Printer 3" },
    ],
  },
  {
    title: "Flags",
    columns: "md:grid-cols-3",
    fields: [
      numberField("fpaket", "F Paket"),
      numberField("forder", "F Order"),
      numberField("fprint", "F Print"),
      numberField("fbarcode", "F Barcode"),
      numberField("fmeal", "F Meal"),
      numberField("ffree", "F Free"),
    ],
  },
  {
    title: "Timing & Restrictions",
    columns: "md:grid-cols-3",
    fields: [
      { key: "checktime", label: "Check Time" },
      { key: "holdtime", label: "Hold Time" },
      { key: "checkidx", label: "Check Index" },
      { key: "kdtime", label: "Kode Time" },
    ],
  },
  {
    title: "Card & Pricing Codes",
    columns: "md:grid-cols-3",
    fields: [
      { key: "kdcard", label: "Kode Card" },
      { key: "kdjnsdn", label: "Kode Jenis DN" },
      { key: "kdprice", label: "Kode Price" },
    ],
  },
];

export const createEmptyMenu = () => ({
  kode: "",
  nama: "",
  kdkel: "",
  stn: "",
  hjual1: "",
  hjual2: "",
  hjual3: "",
  price1: "",
  price2: "",
  price3: "",
  price4: "",
  price5: "",
  pb1: "",
  srv: "",
  disc: "",
  npb1: "",
  nsrv: "",
  ndisc: "",
  prn1: "",
  prn2: "",
  prn3: "",
  fpaket: "",
  forder: "",
  fprint: "",
  fbarcode: "",
  fmeal: "",
  ffree: "",
  checktime: "",
  holdtime: "",
  checkidx: "",
  kdtime: "",
  kdcard: "",
  kdjnsdn: "",
  kdprice: "",
});

export const menuFieldOrder = menuFieldSections.flatMap((section) =>
  section.fields.map((field) => field.key)
);

export const numericMenuFields = new Set(
  menuFieldSections.flatMap((section) =>
    section.fields
      .filter((field) => field.type === "number")
      .map((field) => field.key)
  )
);

export const lokasi = [{
    id: 1,
    locationName: "Tamani",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap"
},
{
    id: 2,
    locationName: "Tamani 2",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 2"
},
{
    id: 3,
    locationName: "Tamani 3",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 3"
},
{
    id: 4,
    locationName: "Tamani 4",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 4"
},
{
    id: 5,
    locationName: "Tamani 5",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 5"
},
{
    id: 6,
    locationName: "Tamani 6",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 6"
},
{
    id: 7,
    locationName: "Tamani 7",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 7"
},
{
    id: 8,
    locationName: "Tamani 8",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 8"
},
{
    id: 9,
    locationName: "Tamani 9",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 9"
},
{
    id: 10,
    locationName: "Tamani 10",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 10"
},
{
    id: 11,
    locationName: "Tamani 11",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 11"
},
{
    id: 12,
    locationName: "Tamani 12",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 12"
},
{
    id: 13,
    locationName: "Tamani 13",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 13"
},
{
    id: 14,
    locationName: "Tamani 14",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 14"
},
{
    id: 15,
    locationName: "Tamani 15",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 15"
},
{
    id: 16,
    locationName: "Tamani 16",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 16"
},
{
    id: 17,
    locationName: "Tamani 17",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 17"
},
{
    id: 18,
    locationName: "Tamani 18",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 18"
},
{
    id: 19,
    locationName: "Tamani 19",
    locationImage: "/logo.png",
    locationDescription: "Tamani lokasi ashiap 19"
}]

function apiData(id){
  switch(id){
    case 1:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_1
    case 2:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_2
    case 3:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_3
    case 4:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_4
    case 5:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_5
    case 6:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_6
    case 7:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_7
    case 8:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_8
    case 9:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_9
    case 10:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_10
    case 11:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_11
    case 12:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_12
    case 13:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_13
    case 14:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_14
    case 15:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_15
    case 16:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_16
    case 17:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_17
    case 18:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_18
    case 19:
      return import.meta.env.VITE_API_BASE_URL_BACKEND_19
    default :
      return null
  }
}

export const API = () => {
  const location = Number(localStorage.getItem("locationId"))
  return apiData(location)
}

export const handleAPI = (outletLocation) => {
  return apiData(outletLocation)
}