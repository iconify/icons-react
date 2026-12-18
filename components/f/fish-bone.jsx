import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w9_zudb1u.css';
import '../../css/z/zh2frob9z.css';
import '../../css/q/qkv0z-bec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w9_zudb1u"/><circle class="zh2frob9z"/><line x1="5" x2="14" y1="12" y2="12"/><path class="qkv0z-bec"/></g>`,
		"fallback": "nodo:fish-bone",
	});
}

export default Component;
