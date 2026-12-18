import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rrt80abav.css';
import '../../css/c/ca18o5b9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rrt80abav"/><circle class="ca18o5b9g"/></g>`,
		"fallback": "nodo:iron",
	});
}

export default Component;
