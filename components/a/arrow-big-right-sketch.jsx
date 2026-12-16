import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/x6ptv_byv.css';
import '../../css/t/tf5wieb4w.css';
import '../../css/z/z400lsblr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="x6ptv_byv"/><path class="tf5wieb4w"/><path class="z400lsblr"/></g>`,
		"fallback": "withicons:arrow-big-right-sketch",
	});
}

export default Component;
