import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/r4vyndb6j.css';
import '../../css/p/p-qbwac8x.css';
import '../../css/d/d3gka7bex.css';
import '../../css/e/en_9yur0b.css';
import '../../css/r/rhn29xbjh.css';
import '../../css/t/tnmjox3uk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="r4vyndb6j"/><path class="p-qbwac8x"/><path class="d3gka7bex"/><path class="en_9yur0b"/><path class="rhn29xbjh"/><path class="tnmjox3uk"/></g>`,
		"fallback": "kubai-line:keyboard",
	});
}

export default Component;
