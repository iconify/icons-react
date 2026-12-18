import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7wrigdjf.css';
import '../../css/m/mib1wlb4d.css';
import '../../css/y/y1qglvs0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c7wrigdjf"/><path class="mib1wlb4d"/><path class="y1qglvs0d"/></g>`,
		"fallback": "nodo:water-jug",
	});
}

export default Component;
