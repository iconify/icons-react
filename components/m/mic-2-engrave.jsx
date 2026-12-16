import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/g62bm4b9o.css';
import '../../css/a/azclkyszo.css';
import '../../css/k/ky7tbjezr.css';
import '../../css/u/uq15oihif.css';
import '../../css/r/rn9at4brp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="g62bm4b9o wm-k"/><path class="azclkyszo wm-a"/><path class="ky7tbjezr wm-shadow"/><path class="uq15oihif wm-k"/><path class="rn9at4brp wm-a"/></g>`,
		"fallback": "withicons:mic-2-engrave",
	});
}

export default Component;
