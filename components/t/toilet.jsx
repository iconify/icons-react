import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ewf0h5rih.css';
import '../../css/v/vvj3h8bgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ewf0h5rih"/><path class="vvj3h8bgg"/></g>`,
		"fallback": "nodo:toilet",
	});
}

export default Component;
