import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/c/ctg_i9wbl.css';
import '../../css/g/g84d3kbht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="ctg_i9wbl wm-k"/><path class="g84d3kbht wm-a"/></g>`,
		"fallback": "withicons:square-split-horizontal-gloss",
	});
}

export default Component;
