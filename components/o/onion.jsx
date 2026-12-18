import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rmvtgzm1e.css';
import '../../css/d/dim_b229i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rmvtgzm1e"/><path class="dim_b229i"/></g>`,
		"fallback": "nodo:onion",
	});
}

export default Component;
