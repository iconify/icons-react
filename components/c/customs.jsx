import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jqju40boj.css';
import '../../css/g/gywajewap.css';
import '../../css/y/y0wsxxnkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jqju40boj"/><path class="gywajewap"/><circle class="y0wsxxnkt"/><line x1="13.4" x2="16" y1="15.4" y2="18"/></g>`,
		"fallback": "nodo:customs",
	});
}

export default Component;
