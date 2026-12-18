import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y6zqpq30n.css';
import '../../css/s/syn8thn9h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y6zqpq30n"/><path class="syn8thn9h"/></g>`,
		"fallback": "nodo:button-battery",
	});
}

export default Component;
