import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ytgzcnb6k.css';
import '../../css/u/umt09ib0y.css';
import '../../css/d/dxlfp7byf.css';
import '../../css/n/nts7uubhh.css';
import '../../css/k/k162fybum.css';
import '../../css/s/sbmxrzbio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ytgzcnb6k"/><path class="umt09ib0y"/><circle class="dxlfp7byf"/><circle class="nts7uubhh"/><circle class="k162fybum"/><circle class="sbmxrzbio"/></g>`,
		"fallback": "nodo:chart-arc",
	});
}

export default Component;
