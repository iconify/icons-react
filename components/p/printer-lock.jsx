import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kziqkmbpe.css';
import '../../css/l/lmnjnnbxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kziqkmbpe"/><path class="lmnjnnbxn"/></g>`,
		"fallback": "nodo:printer-lock",
	});
}

export default Component;
