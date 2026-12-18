import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kj_g7_bka.css';
import '../../css/u/u3dxuoojt.css';
import '../../css/v/vuxzlesos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="kj_g7_bka"/><path class="u3dxuoojt"/><path class="vuxzlesos"/></g>`,
		"fallback": "nodo:compact-mirror",
	});
}

export default Component;
