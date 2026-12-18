import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dmewh4bne.css';
import '../../css/v/v5xie1wml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dmewh4bne"/><path class="v5xie1wml"/></g>`,
		"fallback": "nodo:broccoli",
	});
}

export default Component;
