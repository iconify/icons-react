import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q83ofxbkk.css';
import '../../css/p/pndcq9b5c.css';
import '../../css/o/o8vvx-uyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q83ofxbkk"/><path class="pndcq9b5c"/><path class="o8vvx-uyt"/></g>`,
		"fallback": "biskit:login-2",
	});
}

export default Component;
