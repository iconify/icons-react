import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yc91_5l3c.css';
import '../../css/v/vgrjvfg8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yc91_5l3c"/><path class="vgrjvfg8g"/></g>`,
		"fallback": "nodo:spell-book",
	});
}

export default Component;
