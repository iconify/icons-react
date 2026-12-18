import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ukvreybkh.css';
import '../../css/k/krpfwgbdc.css';
import '../../css/y/y57e5nbij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ukvreybkh"/><path class="krpfwgbdc"/><rect class="y57e5nbij"/><line x1="10" x2="18" y1="14" y2="14"/><line x1="10" x2="15" y1="17" y2="17"/></g>`,
		"fallback": "nodo:newspaper",
	});
}

export default Component;
