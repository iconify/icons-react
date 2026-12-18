import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uo9ujm1_m.css';
import '../../css/u/u07j_vb2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="uo9ujm1_m"/><path class="u07j_vb2g"/><line x1="12" x2="12" y1="7" y2="4.75"/><line x1="6.34" x2="4.75" y1="9.34" y2="7.75"/><line x1="17.66" x2="19.25" y1="9.34" y2="7.75"/></g>`,
		"fallback": "nodo:panic-button",
	});
}

export default Component;
