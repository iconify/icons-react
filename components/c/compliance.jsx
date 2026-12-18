import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/ti-ec-btl.css';
import '../../css/r/r03dqncav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ti-ec-btl"/><path class="r03dqncav"/></g>`,
		"fallback": "nodo:compliance",
	});
}

export default Component;
