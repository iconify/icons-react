import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s75q16q-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s75q16q-t"/><line x1="12.25" x2="17.25" y1="9.5" y2="14.5"/><line x1="17.25" x2="12.25" y1="9.5" y2="14.5"/></g>`,
		"fallback": "nodo:backspace",
	});
}

export default Component;
