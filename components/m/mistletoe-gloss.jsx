import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/r/rojbaqn0p.css';
import '../../css/e/e7739bzat.css';
import '../../css/g/gxm4p-ukq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="rojbaqn0p wm-k"/><path class="e7739bzat wm-k"/><path class="gxm4p-ukq wm-s"/></g>`,
		"fallback": "withicons:mistletoe-gloss",
	});
}

export default Component;
