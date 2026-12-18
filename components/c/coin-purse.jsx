import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y3qjm7fsv.css';
import '../../css/f/fhj3-bh8f.css';
import '../../css/x/xdxjbh2bi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y3qjm7fsv"/><circle class="fhj3-bh8f"/><circle class="xdxjbh2bi"/></g>`,
		"fallback": "nodo:coin-purse",
	});
}

export default Component;
