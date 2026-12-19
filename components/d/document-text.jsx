import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vrqe1fbxi.css';
import '../../css/n/noyz8j3kg.css';
import '../../css/c/c0gypbb3b.css';
import '../../css/o/oxhs_p4zw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vrqe1fbxi"/><path class="noyz8j3kg"/><path class="c0gypbb3b"/><path class="oxhs_p4zw"/></g>`,
		"fallback": "fmicon:document-text",
	});
}

export default Component;
