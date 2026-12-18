import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c2ivscc0p.css';
import '../../css/l/l637jnbfr.css';
import '../../css/d/dczgr3gst.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c2ivscc0p"/><path class="l637jnbfr"/><line x1="14.5" x2="14.5" y1="12.5" y2="17.5"/><path class="dczgr3gst"/></g>`,
		"fallback": "nodo:butter",
	});
}

export default Component;
