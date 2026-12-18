import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t8-ghjb0v.css';
import '../../css/z/zs5-wt12h.css';
import '../../css/s/sct907bfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="t8-ghjb0v"/><circle class="zs5-wt12h"/><path class="sct907bfw"/></g>`,
		"fallback": "nodo:eyeglasses",
	});
}

export default Component;
