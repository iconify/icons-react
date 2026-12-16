import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/j/jh64w8bri.css';
import '../../css/c/c84j9fj2l.css';
import '../../css/s/s3xfsybfl.css';
import '../../css/r/rn4g57g4m.css';
import '../../css/x/x75au-b5d.css';
import '../../css/i/igjfph6pf.css';
import '../../css/t/tgwsfgbel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGay5hcbgG" x1="9.75" x2="13.75" y1="1.25" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="jh64w8bri wm-k"/><path class="c84j9fj2l wm-s"/><path fill="url(#SVGay5hcbgG)" class="s3xfsybfl wm-k"/><path class="rn4g57g4m wm-s"/><path class="wm-shadow x75au-b5d"/><path class="igjfph6pf wm-shine"/><path class="tgwsfgbel wm-shine"/></g>`,
		"fallback": "withicons-valentine:spray-can",
	});
}

export default Component;
