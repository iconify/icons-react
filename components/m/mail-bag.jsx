import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jcr791brp.css';
import '../../css/r/r0_y0z1pe.css';
import '../../css/s/s_h0rzkea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jcr791brp"/><rect class="r0_y0z1pe"/><path class="s_h0rzkea"/></g>`,
		"fallback": "nodo:mail-bag",
	});
}

export default Component;
