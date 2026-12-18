import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vyccugbkl.css';
import '../../css/g/g7dnpyb2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vyccugbkl"/><line x1="7.5" x2="16.5" y1="12.5" y2="12.5"/><path class="g7dnpyb2m"/></g>`,
		"fallback": "nodo:top-hat",
	});
}

export default Component;
