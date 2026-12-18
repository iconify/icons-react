import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mc6p73bdb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mc6p73bdb"/><line x1="4" x2="20" y1="20.25" y2="20.25"/><line x1="12" x2="12" y1="5" y2="2.75"/><line x1="9.25" x2="9.25" y1="6.25" y2="20"/><line x1="14.75" x2="14.75" y1="6.25" y2="20"/><line x1="5.5" x2="18.5" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:bird-cage",
	});
}

export default Component;
