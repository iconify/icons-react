import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/o/ojea60bmv.css';
import '../../css/z/zagaylb1h.css';
import '../../css/n/nof2__bli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="ojea60bmv"/><circle class="zagaylb1h"/><path class="nof2__bli"/></g>`,
		"fallback": "nodo:smirk",
	});
}

export default Component;
