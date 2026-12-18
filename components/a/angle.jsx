import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ckdjdlkqq.css';
import '../../css/s/s5lxc8bfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ckdjdlkqq"/><path class="s5lxc8bfr"/></g>`,
		"fallback": "nodo:angle",
	});
}

export default Component;
