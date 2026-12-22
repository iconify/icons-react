import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/o0ymwfb4o.css';
import '../../css/d/dncwi1bmd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="o0ymwfb4o"/><path class="dncwi1bmd"/></g>`,
		"fallback": "matita:circle-slash",
	});
}

export default Component;
