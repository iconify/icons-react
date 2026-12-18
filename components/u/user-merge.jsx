import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pokfy5bsm.css';
import '../../css/t/tgeksbclc.css';
import '../../css/t/tnxz3do7k.css';
import '../../css/g/gd3clo00v.css';
import '../../css/z/zl61012kd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="pokfy5bsm"/><path class="tgeksbclc"/><circle class="tnxz3do7k"/><path class="gd3clo00v"/><path class="zl61012kd"/></g>`,
		"fallback": "nodo:user-merge",
	});
}

export default Component;
