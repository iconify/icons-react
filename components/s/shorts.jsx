import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ux2phj93n.css';
import '../../css/x/xim37-bfp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ux2phj93n"/><line x1="5" x2="19" y1="7.5" y2="7.5"/><path class="xim37-bfp"/></g>`,
		"fallback": "nodo:shorts",
	});
}

export default Component;
