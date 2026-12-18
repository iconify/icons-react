import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yms5d9bsd.css';
import '../../css/t/tuabb2bji.css';
import '../../css/j/jmxpclb3m.css';
import '../../css/k/k1lkxhbgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yms5d9bsd"/><path class="tuabb2bji"/><circle class="jmxpclb3m"/><circle class="k1lkxhbgc"/></g>`,
		"fallback": "nodo:geology",
	});
}

export default Component;
