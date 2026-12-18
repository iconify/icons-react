import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ic5f75rby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ic5f75rby"/><line x1="4.5" x2="16" y1="17.75" y2="17.75"/><line x1="9" x2="20.5" y1="21.25" y2="21.25"/></g>`,
		"fallback": "nodo:cloud-moon-fog",
	});
}

export default Component;
