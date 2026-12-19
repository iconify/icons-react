import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4i9t5bbj.css';
import '../../css/w/w9zfuptsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t4i9t5bbj"/><path class="w9zfuptsc"/></g>`,
		"fallback": "fmicon:pill-twotone",
	});
}

export default Component;
