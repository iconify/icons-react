import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-xl62bvr.css';
import '../../css/l/l5goj9tdn.css';
import '../../css/a/a-e-e4qem.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/d/dlb0v1bxj.css';
import '../../css/j/j745dbb_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="y-xl62bvr"/><circle class="l5goj9tdn"/><circle class="a-e-e4qem"/><circle class="k5cuun4bu"/><circle class="dlb0v1bxj"/><circle class="j745dbb_f"/></g>`,
		"fallback": "nodo:dice",
	});
}

export default Component;
