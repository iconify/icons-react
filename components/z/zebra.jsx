import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ezhuknb0i.css';
import '../../css/c/ch02wabht.css';
import '../../css/w/w8oc5dxpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ezhuknb0i"/><path class="ch02wabht"/><circle class="w8oc5dxpx"/></g>`,
		"fallback": "nodo:zebra",
	});
}

export default Component;
