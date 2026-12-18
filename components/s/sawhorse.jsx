import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b5v0debmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b5v0debmi"/><line x1="4.5" x2="9" y1="14.25" y2="14.25"/><line x1="15" x2="19.5" y1="14.25" y2="14.25"/></g>`,
		"fallback": "nodo:sawhorse",
	});
}

export default Component;
