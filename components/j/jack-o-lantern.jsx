import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cs96_tbwf.css';
import '../../css/f/f1pdi0bye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cs96_tbwf"/><path class="f1pdi0bye"/></g>`,
		"fallback": "nodo:jack-o-lantern",
	});
}

export default Component;
