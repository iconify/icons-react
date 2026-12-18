import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bzds94yhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bzds94yhl"/><line x1="8.25" x2="9.25" y1="9.25" y2="8.75"/><line x1="11.5" x2="12.5" y1="7.25" y2="6.75"/><line x1="14.5" x2="15.5" y1="9.25" y2="8.75"/></g>`,
		"fallback": "nodo:rice-bowl",
	});
}

export default Component;
