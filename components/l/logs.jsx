import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xftrecc6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xftrecc6u"/><line x1="6.75" x2="7.5" y1="8.5" y2="8.5"/><line x1="10.5" x2="17.5" y1="8.5" y2="8.5"/><line x1="6.75" x2="7.5" y1="12" y2="12"/><line x1="10.5" x2="15.5" y1="12" y2="12"/><line x1="6.75" x2="7.5" y1="15.5" y2="15.5"/><line x1="10.5" x2="16.5" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:logs",
	});
}

export default Component;
