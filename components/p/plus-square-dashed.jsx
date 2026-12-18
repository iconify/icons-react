import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciaq1zogv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ciaq1zogv"/><line x1="10.5" x2="13.5" y1="3" y2="3"/><line x1="21" x2="21" y1="10.5" y2="13.5"/><line x1="10.5" x2="13.5" y1="21" y2="21"/><line x1="3" x2="3" y1="10.5" y2="13.5"/><line x1="12" x2="12" y1="8" y2="16"/><line x1="8" x2="16" y1="12" y2="12"/></g>`,
		"fallback": "nodo:plus-square-dashed",
	});
}

export default Component;
