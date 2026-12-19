import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jv8g2s4vm.css';
import '../../css/p/prl1i1byj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jv8g2s4vm"/><path class="prl1i1byj"/></g>`,
		"fallback": "fmicon:next",
	});
}

export default Component;
