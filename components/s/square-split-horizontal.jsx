import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/d/dx9oxnbph.css';
import '../../css/x/x3n6msbhe.css';
import '../../css/y/y05upebor.css';
import '../../css/v/v6m1j9znb.css';
import '../../css/l/l-f5-wfqa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGn12SaeCO" x1="10" x2="14" y1="1.01" y2="23" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="dx9oxnbph wm-k"/><path class="wm-a x3n6msbhe"/><path fill="url(#SVGn12SaeCO)" class="wm-k y05upebor"/><path class="v6m1j9znb wm-a"/><path class="l-f5-wfqa wm-shadow"/></g>`,
		"fallback": "withicons-valentine:square-split-horizontal",
	});
}

export default Component;
