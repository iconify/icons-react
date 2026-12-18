import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dd-tssbeh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dd-tssbeh"/><line x1="6.75" x2="6.75" y1="9" y2="15"/><line x1="10.25" x2="10.25" y1="9" y2="15"/><line x1="13.75" x2="13.75" y1="9" y2="15"/><line x1="17.25" x2="17.25" y1="9" y2="15"/></g>`,
		"fallback": "nodo:container",
	});
}

export default Component;
