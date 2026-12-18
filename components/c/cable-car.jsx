import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tifebp-lz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="2.75" x2="21.25" y1="6.5" y2="3"/><line x1="12" x2="12" y1="4.75" y2="9"/><rect class="tifebp-lz"/><line x1="5.5" x2="18.5" y1="14" y2="14"/><line x1="12" x2="12" y1="9" y2="14"/></g>`,
		"fallback": "nodo:cable-car",
	});
}

export default Component;
