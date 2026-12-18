import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uru0ifjob.css';
import '../../css/p/p24axl-hn.css';
import '../../css/i/ifsofsb8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uru0ifjob"/><circle class="p24axl-hn"/><line x1="11.75" x2="16.5" y1="7.5" y2="7.5"/><path class="ifsofsb8g"/></g>`,
		"fallback": "nodo:post-plus",
	});
}

export default Component;
