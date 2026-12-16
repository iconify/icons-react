import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/k/k283tnbhp.css';
import '../../css/d/d3wyhzhbg.css';
import '../../css/a/aou6ynb5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="k283tnbhp wm-k"/><path class="d3wyhzhbg wm-k"/><path class="aou6ynb5l wm-a"/></g>`,
		"fallback": "withicons:lion-head-gloss",
	});
}

export default Component;
