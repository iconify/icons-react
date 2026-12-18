import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xd7qjacxg.css';
import '../../css/v/vqmqlnbmt.css';
import '../../css/c/czdscmbfn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xd7qjacxg"/><circle class="vqmqlnbmt"/><path class="czdscmbfn"/></g>`,
		"fallback": "nodo:horse",
	});
}

export default Component;
