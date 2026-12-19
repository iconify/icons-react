import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hckc23btm.css';
import '../../css/n/noyz8j3kg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hckc23btm"/><path class="noyz8j3kg"/></g>`,
		"fallback": "fmicon:document-twotone",
	});
}

export default Component;
