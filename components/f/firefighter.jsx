import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g053oh4_c.css';
import '../../css/v/vxuliakqr.css';
import '../../css/y/y4_gcgc0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g053oh4_c"/><path class="vxuliakqr"/><path class="y4_gcgc0b"/></g>`,
		"fallback": "nodo:firefighter",
	});
}

export default Component;
