import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ye75ecewi.css';
import '../../css/t/tiq2rsbgo.css';
import '../../css/y/ybbzr8bjs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ye75ecewi"/><circle class="tiq2rsbgo"/><path class="ybbzr8bjs"/></g>`,
		"fallback": "nodo:wedding-rings",
	});
}

export default Component;
