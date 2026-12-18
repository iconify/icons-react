import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/huda-392l.css';
import '../../css/e/es92d3_iv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="huda-392l"/><path class="es92d3_iv"/></g>`,
		"fallback": "biskit:edit-2",
	});
}

export default Component;
