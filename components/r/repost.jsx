import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w81326bvj.css';
import '../../css/a/awzns3nld.css';
import '../../css/h/hr6clxbmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w81326bvj"/><path class="awzns3nld"/><path class="hr6clxbmo"/></g>`,
		"fallback": "nodo:repost",
	});
}

export default Component;
