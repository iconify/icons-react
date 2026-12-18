import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pc83_84td.css';
import '../../css/r/ra0hulcer.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pc83_84td"/><path class="ra0hulcer"/><line x1="8" x2="10.5" y1="9" y2="9"/><line x1="8" x2="9.75" y1="12.5" y2="12.5"/><line x1="8" x2="10.5" y1="16" y2="16"/></g>`,
		"fallback": "nodo:measuring-cup",
	});
}

export default Component;
