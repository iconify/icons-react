import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rmgt_0bvs.css';
import '../../css/d/dr6qd7d6i.css';
import '../../css/y/ymz8cv61w.css';
import '../../css/k/kdix64bik.css';
import '../../css/v/vfi275lan.css';
import '../../css/d/doz4-mp1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rmgt_0bvs"/><path class="dr6qd7d6i"/><path class="ymz8cv61w"/><path class="kdix64bik"/><path class="vfi275lan"/><path class="doz4-mp1s"/></g>`,
		"fallback": "fmicon:programming-arrows-outline",
	});
}

export default Component;
