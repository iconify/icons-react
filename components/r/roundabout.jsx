import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ei3b5nwen.css';
import '../../css/t/tf5rw1bjd.css';
import '../../css/o/ons53cb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ei3b5nwen"/><path class="tf5rw1bjd"/><circle class="ons53cb4g"/></g>`,
		"fallback": "nodo:roundabout",
	});
}

export default Component;
