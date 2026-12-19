import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/agk3l_g6b.css';
import '../../css/j/jbyz9qbvd.css';
import '../../css/f/f48r6gqvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGuYzKAJST" x1="0" x2="0" y1="0" y2="1"><stop class="agk3l_g6b"/><stop offset="1" class="jbyz9qbvd"/></linearGradient><path id="SVGbEDzZc2M" class="f48r6gqvq"/></defs><use fill="url(#SVGuYzKAJST)" href="#SVGbEDzZc2M"/></g>`,
		"fallback": "fmicon-color:component-glass",
	});
}

export default Component;
