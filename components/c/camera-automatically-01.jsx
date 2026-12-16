import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f9o63wkuk.css';
import '../../css/v/vb53fh55c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f9o63wkuk"/><path class="vb53fh55c"/></g>`,
		"fallback": "hugeicons:camera-automatically-01",
	});
}

export default Component;
