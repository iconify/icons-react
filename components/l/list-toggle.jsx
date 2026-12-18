import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6zstkb8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v6zstkb8f"/><line x1="10.5" x2="20" y1="6" y2="6"/><line x1="12.5" x2="20" y1="12" y2="12"/><line x1="10.5" x2="20" y1="18" y2="18"/></g>`,
		"fallback": "nodo:list-toggle",
	});
}

export default Component;
