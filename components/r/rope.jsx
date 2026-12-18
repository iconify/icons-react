import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dn9e6rbjs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dn9e6rbjs"/><line x1="20.75" x2="20.75" y1="12" y2="20.5"/></g>`,
		"fallback": "nodo:rope",
	});
}

export default Component;
