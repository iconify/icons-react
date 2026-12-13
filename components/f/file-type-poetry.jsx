import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a7rz0gcnv {
  stop-color: var(--svg-color--e2e6f3, #e2e6f3);
}

.c76yjac-p {
  stop-color: var(--svg-color--6877ec, #6877ec);
}

.g_hrb4b3y {
  stop-color: var(--svg-color--294ca7, #294ca7);
}

.hw7bh-bsi {
  d: path("m5 24.4l.85.87c6-.2 11.4-2.8 15.3-6.8l-.6-.6a22 22 0 0 1-7.13 4.84A22 22 0 0 1 5 24.4");
}

.jkioz3www {
  d: path("m5 2l15.56 15.85l.4-.43z");
}

.jnvgq8byi {
  d: path("M5 24.4c12.15 0 22-10.02 22-22.4H5z");
}

.k3qw8myke {
  d: path("M24.81 22.18L5 2l18 21.86a29 29 0 0 0 1.81-1.68");
}

.lpl9gzcyq {
  stop-color: var(--svg-color--4352b9, #4352b9);
}

.mzag21e2y {
  stop-color: var(--svg-color--8397cc, #8397cc);
}

.noh8eqbmw {
  stop-color: var(--svg-color--0080c5, #0080c5);
}

.t_nxhac6o {
  stop-color: var(--svg-color--00d5ff, #00d5ff);
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.vjf-m3bdy {
  d: path("M10.49 30a28 28 0 0 0 14.32-7.82L5 2v22.4z");
}
</style><defs><radialGradient id="SVG4bG21b9S" cx="24" cy="34" r="28" gradientUnits="userSpaceOnUse"><stop class="c76yjac-p"/><stop offset="1" class="lpl9gzcyq"/></radialGradient><radialGradient id="SVGWJC2pbFT" cx="5" cy="1" r="37" href="#SVG4bG21b9S"><stop class="t_nxhac6o"/><stop offset="1" class="noh8eqbmw"/></radialGradient><radialGradient id="SVGFVBp5Xos" cx="15" cy="0" r="22" href="#SVG4bG21b9S"><stop class="vc--wpv5i"/><stop offset="1"/></radialGradient><linearGradient id="SVGJFIrrOsO" x1="6" x2="16" y1="5" y2="27" gradientUnits="userSpaceOnUse"><stop class="g_hrb4b3y"/><stop offset="1" class="vc--wpv5i"/></linearGradient><linearGradient id="SVGjGS3GdIm" x1="-9" x2="25" y1="-5" y2="34" href="#SVGJFIrrOsO"><stop class="c76yjac-p"/><stop offset="1" class="vc--wpv5i"/></linearGradient><linearGradient id="SVGGeJBfelr" x1="-5" x2="25" y1="-12" y2="23" href="#SVGJFIrrOsO"><stop class="mzag21e2y"/><stop offset=".7" class="a7rz0gcnv"/><stop offset="1" class="vc--wpv5i"/></linearGradient></defs><g fill="url(#SVG4bG21b9S)"><path id="SVGNZtP6byK" class="vjf-m3bdy"/></g><path fill="url(#SVGWJC2pbFT)" class="jnvgq8byi"/><path fill="url(#SVGJFIrrOsO)" class="hw7bh-bsi"/><use fill="url(#SVGjGS3GdIm)" href="#SVGNZtP6byK"/><path fill="url(#SVGGeJBfelr)" class="k3qw8myke"/><path fill="url(#SVGFVBp5Xos)" class="jkioz3www"/>`,
		"fallback": "vscode-icons:file-type-poetry",
	});
}

export default Component;
