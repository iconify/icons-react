import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d0jwcubql.css';
import '../../css/b/bcn0mhx1l.css';
import '../../css/s/ssxvwii7s.css';
import '../../css/s/szewt6bkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d0jwcubql"/><path class="bcn0mhx1l"/><path class="ssxvwii7s"/><path class="szewt6bkm"/></g>`,
		"fallback": "biskit:delivery-truck-check",
	});
}

export default Component;
