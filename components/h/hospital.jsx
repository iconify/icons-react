import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yf8ffvqxq.css';
import '../../css/r/r3af1abja.css';
import '../../css/j/j_v84ubip.css';
import '../../css/w/wx-_a2byt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yf8ffvqxq"/><path class="r3af1abja"/><path class="j_v84ubip"/><path class="wx-_a2byt"/></g>`,
		"fallback": "kubai-line:hospital",
	});
}

export default Component;
