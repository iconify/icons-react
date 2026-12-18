import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/syqr7ejme.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="syqr7ejme"/><line x1="16.5" x2="16.5" y1="13.5" y2="20.5"/><line x1="15.5" x2="15.5" y1="6.5" y2="13.5"/></g>`,
		"fallback": "nodo:towel",
	});
}

export default Component;
