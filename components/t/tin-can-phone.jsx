import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-v5t3pnu.css';
import '../../css/v/vwz05pb0j.css';
import '../../css/r/rjfw50bxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v-v5t3pnu"/><path class="vwz05pb0j"/><path class="rjfw50bxp"/></g>`,
		"fallback": "nodo:tin-can-phone",
	});
}

export default Component;
