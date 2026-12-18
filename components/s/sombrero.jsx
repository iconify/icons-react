import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zmwsetxct.css';
import '../../css/q/q68wde6cn.css';
import '../../css/z/zx26iwjrq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zmwsetxct"/><path class="q68wde6cn"/><path class="zx26iwjrq"/></g>`,
		"fallback": "nodo:sombrero",
	});
}

export default Component;
