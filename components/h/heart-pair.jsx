import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/r/rcp5ljj9e.css';
import '../../css/y/yv8rqwf4w.css';
import '../../css/p/pe6uk4bmq.css';
import '../../css/q/qvs7v_bga.css';
import '../../css/f/fgtlxacfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGpqaMrd2I" x1="6" x2="12" y1="3" y2="16" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGpqaMrd2I)" class="rcp5ljj9e wm-k"/><path class="wm-shine yv8rqwf4w"/><path class="pe6uk4bmq wm-shine"/><path class="qvs7v_bga wm-a"/><path class="fgtlxacfs wm-a"/></g>`,
		"fallback": "withicons-utsav:heart-pair",
	});
}

export default Component;
