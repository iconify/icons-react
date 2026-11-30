import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ldzkskbbr.css';
import '../../css/w/whl4dtb6n.css';
import '../../css/j/ji5ff9bmh.css';
import '../../css/e/ew0d9839n.css';
import '../../css/f/fy-vvxk-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ldzkskbbr"/><path class="whl4dtb6n"/><path class="ji5ff9bmh"/><path class="ew0d9839n"/><path class="fy-vvxk-x"/></g>`,
		"fallback": "kubai-line:hat-glasses",
	});
}

export default Component;
