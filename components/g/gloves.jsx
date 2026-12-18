import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vjx--5bgc.css';
import '../../css/b/bdm6t4b4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vjx--5bgc"/><rect class="bdm6t4b4g"/></g>`,
		"fallback": "nodo:gloves",
	});
}

export default Component;
