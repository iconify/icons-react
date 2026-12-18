import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/f/flo5hwbkb.css';
import '../../css/u/uhdh3rbsn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="flo5hwbkb"/><path class="uhdh3rbsn"/></g>`,
		"fallback": "biskit:diagram-line",
	});
}

export default Component;
