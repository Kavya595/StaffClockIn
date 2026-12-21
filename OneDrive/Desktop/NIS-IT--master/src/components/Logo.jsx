import logoMark from '../assets/brand/logo-mark.png'
import logoMarkWhite from '../assets/brand/logo-mark-white.png'
import logoMarkLime from '../assets/brand/logo-mark-lime.png'

// 'dark'  = full-color mark, for use on light/white backgrounds (Navbar).
// 'light' = all-white mark, for use on dark backgrounds (Footer, mobile Offcanvas)
//           so it doesn't blend into the background.
// 'lime'  = lime-green mark, for extra contrast/pop on dark backgrounds
//           (Footer, mobile Offcanvas).
//
// The "IT Consultants Pvt. LTD." subheading is rendered as real text (not baked
// into the logo raster) so it stays crisp and can be sized independently of the mark.
export default function Logo({ variant = 'dark', className = '' }) {
  const mark = variant === 'lime' ? logoMarkLime : variant === 'light' ? logoMarkWhite : logoMark
  const subColor = variant === 'lime' ? 'text-primary' : variant === 'light' ? 'text-white/85' : 'text-deep'
  const lineColor = variant === 'lime' ? 'bg-primary' : variant === 'light' ? 'bg-white/50' : 'bg-primary'

  return (
    <span className={`inline-flex flex-col ${className}`}>
      <img
        src={mark}
        alt="NIS IT Consultants Pvt. Ltd."
        className="h-5 xs:h-6 sm:h-7 md:h-8 lg:h-9 w-auto object-contain"
      />
      <span className="flex mt-0.5 sm:mt-1 items-center justify-center gap-1 sm:gap-1.5">
        <span className={`h-px w-2 sm:w-3 lg:w-4 ${lineColor}`} />
        <span
          className={`text-[6px] xs:text-[7px] sm:text-[8px] md:text-[9px] lg:text-[10px] font-semibold uppercase tracking-[0.08em] sm:tracking-[0.12em] whitespace-nowrap ${subColor}`}
        >
          IT Consultants Pvt. LTD.
        </span>
        <span className={`h-px w-2 sm:w-3 lg:w-4 ${lineColor}`} />
      </span>
    </span>
  )
}
