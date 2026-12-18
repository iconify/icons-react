import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vrra-6byc.css';
import '../../css/c/c3o9ys13d.css';
import '../../css/n/nt9hkqb4b.css';
import '../../css/x/xobt_shhi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vrra-6byc"/><path class="c3o9ys13d"/><rect class="nt9hkqb4b"/><path class="xobt_shhi"/></g>`,
		"fallback": "nodo:wristband",
	});
}

export default Component;
