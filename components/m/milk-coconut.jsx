import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/i/i7tmg0qyi.css';
import '../../css/u/uvaiwsy5w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="i7tmg0qyi"/><path class="uvaiwsy5w"/></g>`,
		"fallback": "hugeicons:milk-coconut",
	});
}

export default Component;
