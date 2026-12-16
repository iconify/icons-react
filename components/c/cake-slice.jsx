import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/x/xmiya-bcz.css';
import '../../css/g/go3chb8ad.css';
import '../../css/x/xjt5pvbcp.css';
import '../../css/e/evfoltbdf.css';
import '../../css/l/l8d0z-nhr.css';
import '../../css/k/kn-7k91gj.css';
import '../../css/l/lj90ohbgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwHCEfcZJ" x1="10" x2="14" y1="1.51" y2="20.97" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="wm-k xmiya-bcz"/><path class="go3chb8ad wm-a"/><path class="wm-deco xjt5pvbcp"/><path fill="url(#SVGwHCEfcZJ)" class="evfoltbdf wm-k"/><path class="l8d0z-nhr wm-a"/><path class="kn-7k91gj wm-shadow"/><path class="lj90ohbgb wm-shine"/></g>`,
		"fallback": "withicons-valentine:cake-slice",
	});
}

export default Component;
