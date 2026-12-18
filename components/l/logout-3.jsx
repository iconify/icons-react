import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ub2judb9k.css';
import '../../css/q/q-zknwbsr.css';
import '../../css/j/jljm49bvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ub2judb9k"/><path class="q-zknwbsr"/><path class="jljm49bvh"/></g>`,
		"fallback": "biskit:logout-3",
	});
}

export default Component;
