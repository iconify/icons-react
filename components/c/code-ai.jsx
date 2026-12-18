import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/n/nudlrh9er.css';
import '../../css/a/adji7pbdk.css';
import '../../css/j/j4re8ktzx.css';
import '../../css/f/fq6_n3b8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="nudlrh9er"/><path class="adji7pbdk"/><path class="j4re8ktzx"/><path class="fq6_n3b8y"/></g>`,
		"fallback": "biskit:code-ai",
	});
}

export default Component;
