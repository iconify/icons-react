import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/j/jywbhhbfc.css';
import '../../css/j/jlmm443tl.css';
import '../../css/f/fq6_n3b8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="jywbhhbfc"/><path class="jlmm443tl"/><path class="fq6_n3b8y"/></g>`,
		"fallback": "biskit:inbox-ai",
	});
}

export default Component;
