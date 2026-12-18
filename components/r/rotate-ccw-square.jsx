import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h9id-wbrf.css';
import '../../css/z/zpsz7nfqj.css';
import '../../css/a/arvnrebnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="h9id-wbrf"/><path class="zpsz7nfqj"/><path class="arvnrebnk"/></g>`,
		"fallback": "nodo:rotate-ccw-square",
	});
}

export default Component;
