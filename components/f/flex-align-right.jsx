import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fu-hw9fgo.css';
import '../../css/v/vyoq06bwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fu-hw9fgo"/><path class="vyoq06bwk"/></g>`,
		"fallback": "biskit:flex-align-right",
	});
}

export default Component;
