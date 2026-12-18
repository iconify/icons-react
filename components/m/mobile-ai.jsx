import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/m/mmik1bpmz.css';
import '../../css/w/wdz7i7bge.css';
import '../../css/f/fq6_n3b8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="mmik1bpmz"/><path class="wdz7i7bge"/><path class="fq6_n3b8y"/></g>`,
		"fallback": "biskit:mobile-ai",
	});
}

export default Component;
