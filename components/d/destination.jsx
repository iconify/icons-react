import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tgfudfbql.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="9.5" x2="9.5" y1="3.25" y2="18.5"/><path class="tgfudfbql"/></g>`,
		"fallback": "nodo:destination",
	});
}

export default Component;
