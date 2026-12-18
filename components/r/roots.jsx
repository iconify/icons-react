import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/de9n6fb2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="21" y1="5.5" y2="5.5"/><line x1="12" x2="12" y1="5.5" y2="20.75"/><path class="de9n6fb2x"/></g>`,
		"fallback": "nodo:roots",
	});
}

export default Component;
