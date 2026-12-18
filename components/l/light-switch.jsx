import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o7-oh0npp.css';
import '../../css/n/n0xs58-ct.css';
import '../../css/z/zlunheyok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="o7-oh0npp"/><path class="n0xs58-ct"/><path class="zlunheyok"/></g>`,
		"fallback": "kubai-line:light-switch",
	});
}

export default Component;
