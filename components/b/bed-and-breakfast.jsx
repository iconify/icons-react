import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_bh73prh.css';
import '../../css/r/rmriee5jk.css';
import '../../css/s/s7gy-bqpa.css';
import '../../css/n/n6o3tccco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g_bh73prh"/><path class="rmriee5jk"/><path class="s7gy-bqpa"/><path class="n6o3tccco"/></g>`,
		"fallback": "nodo:bed-and-breakfast",
	});
}

export default Component;
