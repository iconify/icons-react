import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/itusokvua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="itusokvua"/><line x1="12" x2="10.75" y1="8.25" y2="11.5"/><line x1="12" x2="13.25" y1="8.25" y2="11.5"/></g>`,
		"fallback": "nodo:sack",
	});
}

export default Component;
