import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pq5mr6xrb.css';
import '../../css/a/a88bm4bsi.css';
import '../../css/i/i1vtx3e1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pq5mr6xrb"/><path class="a88bm4bsi"/><path class="i1vtx3e1j"/></g>`,
		"fallback": "fmicon:ticket-expired-outline",
	});
}

export default Component;
