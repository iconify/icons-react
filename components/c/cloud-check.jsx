import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wdhak6boj.css';
import '../../css/x/xwkj7ka4k.css';
import '../../css/v/vnwa12kmh.css';
import '../../css/a/aydk6kvip.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wdhak6boj"/><path class="xwkj7ka4k"/><path class="vnwa12kmh"/><path class="aydk6kvip"/></g>`,
		"fallback": "matita:cloud-check",
	});
}

export default Component;
