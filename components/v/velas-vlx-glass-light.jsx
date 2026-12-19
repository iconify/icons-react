import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qrmtmtalq.css';
import '../../css/c/cpzw0zpaw.css';
import '../../css/f/fku0jmflq.css';
import '../../css/z/zi7l-bt0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><path id="SVGeNiFueID" class="qrmtmtalq"/><path id="SVGJ77F5ceB" class="cpzw0zpaw"/><linearGradient id="SVGG1ufqeCC" x1="0" x2="0" y1="0" y2="1"><stop class="fku0jmflq"/><stop offset="1" class="zi7l-bt0s"/></linearGradient></defs><use fill="url(#SVGG1ufqeCC)" href="#SVGeNiFueID"/><use fill="url(#SVGG1ufqeCC)" href="#SVGJ77F5ceB"/></g>`,
		"fallback": "fmicon-color:velas-vlx-glass-light",
	});
}

export default Component;
