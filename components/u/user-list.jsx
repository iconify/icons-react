import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eb-jj88gg.css';
import '../../css/y/yflyypbwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="eb-jj88gg"/><path class="yflyypbwn"/><line x1="16.5" x2="21" y1="7" y2="7"/><line x1="16.5" x2="21" y1="12" y2="12"/><line x1="16.5" x2="21" y1="17" y2="17"/></g>`,
		"fallback": "nodo:user-list",
	});
}

export default Component;
