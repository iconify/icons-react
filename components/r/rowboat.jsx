import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cwo88pbdv.css';
import '../../css/o/o13au0_la.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cwo88pbdv"/><line x1="9.5" x2="5.64" y1="12" y2="6.22"/><line x1="14.5" x2="18.36" y1="12" y2="6.22"/><path class="o13au0_la"/></g>`,
		"fallback": "nodo:rowboat",
	});
}

export default Component;
