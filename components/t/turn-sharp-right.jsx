import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o62fpws0g.css';
import '../../css/s/sbits8t6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o62fpws0g"/><path class="sbits8t6l"/></g>`,
		"fallback": "nodo:turn-sharp-right",
	});
}

export default Component;
