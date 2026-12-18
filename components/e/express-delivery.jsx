import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xl51ymo_c.css';
import '../../css/a/a1wdeabgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xl51ymo_c"/><path class="a1wdeabgm"/><line x1="15" x2="15" y1="12" y2="19"/><line x1="12" x2="18" y1="6.75" y2="10.25"/><line x1="3" x2="6" y1="8.5" y2="8.5"/><line x1="4" x2="6" y1="12" y2="12"/><line x1="3" x2="6" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:express-delivery",
	});
}

export default Component;
