import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sxxn-vbgt.css';
import '../../css/l/llc6mabsz.css';
import '../../css/o/ojea60bmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sxxn-vbgt"/><path class="llc6mabsz"/><circle class="ojea60bmv"/></g>`,
		"fallback": "nodo:goat",
	});
}

export default Component;
