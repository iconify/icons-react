import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qrmtmtalq.css';
import '../../css/c/cpzw0zpaw.css';
import '../../css/a/agk3l_g6b.css';
import '../../css/j/jbyz9qbvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><path id="SVGeNiFueID" class="qrmtmtalq"/><path id="SVGJ77F5ceB" class="cpzw0zpaw"/><linearGradient id="SVGuYzKAJST" x1="0" x2="0" y1="0" y2="1"><stop class="agk3l_g6b"/><stop offset="1" class="jbyz9qbvd"/></linearGradient></defs><use fill="url(#SVGuYzKAJST)" href="#SVGeNiFueID"/><use fill="url(#SVGuYzKAJST)" href="#SVGJ77F5ceB"/></g>`,
		"fallback": "fmicon-color:velas-vlx-glass",
	});
}

export default Component;
