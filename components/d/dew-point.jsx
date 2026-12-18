import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g77c_e_hk.css';
import '../../css/i/ium9lbbqp.css';
import '../../css/o/onyy7kjmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g77c_e_hk"/><line x1="7.25" x2="7.25" y1="10" y2="17.25"/><path class="ium9lbbqp"/><path class="onyy7kjmn"/></g>`,
		"fallback": "nodo:dew-point",
	});
}

export default Component;
