import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hun2z5r2p.css';
import '../../css/c/cmik47b1j.css';
import '../../css/z/zs9n7mi1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="hun2z5r2p"/><circle class="cmik47b1j"/><path class="zs9n7mi1e"/></g>`,
		"fallback": "nodo:couple",
	});
}

export default Component;
