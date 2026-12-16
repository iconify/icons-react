import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/m/m1aq5rbbt.css';
import '../../css/r/ruxekabgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="m1aq5rbbt wm-k"/><path class="ruxekabgs wm-a"/></g>`,
		"fallback": "withicons:sliders-horizontal-gloss",
	});
}

export default Component;
