import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rj-fbyb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rj-fbyb4g"/><line x1="6.5" x2="17.5" y1="10" y2="10"/><line x1="6.5" x2="17.5" y1="13.5" y2="13.5"/><line x1="6.5" x2="13.5" y1="17" y2="17"/></g>`,
		"fallback": "nodo:popover",
	});
}

export default Component;
