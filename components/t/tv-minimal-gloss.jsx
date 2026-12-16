import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/k/khblg_5ep.css';
import '../../css/o/oeap2hbmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="khblg_5ep wm-k"/><path class="oeap2hbmj wm-a"/></g>`,
		"fallback": "withicons:tv-minimal-gloss",
	});
}

export default Component;
