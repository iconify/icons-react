import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wq7pembvu.css';
import '../../css/d/dxwut5yxq.css';
import '../../css/j/j9bum1bsb.css';
import '../../css/m/mfel_sbub.css';
import '../../css/r/r5dcy0bgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wq7pembvu"/><circle class="dxwut5yxq"/><path class="j9bum1bsb"/><path class="mfel_sbub"/><circle class="r5dcy0bgb"/></g>`,
		"fallback": "nodo:photo-printer",
	});
}

export default Component;
