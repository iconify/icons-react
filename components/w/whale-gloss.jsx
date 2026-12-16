import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/m/m5mt_5j6o.css';
import '../../css/v/veoutpb7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="m5mt_5j6o wm-k"/><path class="veoutpb7i wm-s"/></g>`,
		"fallback": "withicons:whale-gloss",
	});
}

export default Component;
