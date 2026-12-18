import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jinjv2aka.css';
import '../../css/o/obj7d1b6l.css';
import '../../css/f/f1u4icb4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jinjv2aka"/><path class="obj7d1b6l"/><path class="f1u4icb4b"/></g>`,
		"fallback": "biskit:export-circle",
	});
}

export default Component;
