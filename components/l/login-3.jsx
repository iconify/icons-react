import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gtgd75byf.css';
import '../../css/h/hhirdqpne.css';
import '../../css/j/jljm49bvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gtgd75byf"/><path class="hhirdqpne"/><path class="jljm49bvh"/></g>`,
		"fallback": "biskit:login-3",
	});
}

export default Component;
