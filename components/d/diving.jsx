import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iq879h0ie.css';
import '../../css/h/hokg5lbtk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="iq879h0ie"/><path class="hokg5lbtk"/></g>`,
		"fallback": "nodo:diving",
	});
}

export default Component;
