import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/q9ors9bot.css';
import '../../css/z/z10i4c7ka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="q9ors9bot"/><path class="z10i4c7ka"/></g>`,
		"fallback": "hugeicons:telescope-01",
	});
}

export default Component;
