import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cq6u-731h.css';
import '../../css/t/tkul9rbvp.css';
import '../../css/y/ytopibb5c.css';
import '../../css/j/jbu4ykalm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="cq6u-731h"/><path class="tkul9rbvp"/><circle class="ytopibb5c"/><path class="jbu4ykalm"/></g>`,
		"fallback": "nodo:id-badge",
	});
}

export default Component;
