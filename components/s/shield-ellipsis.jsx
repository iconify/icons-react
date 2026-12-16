import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/q72l33bxi.css';
import '../../css/l/lgn495ldi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="q72l33bxi"/><path class="lgn495ldi"/></g>`,
		"fallback": "withicons-bauhaus:shield-ellipsis",
	});
}

export default Component;
