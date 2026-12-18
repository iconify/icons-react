import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mnrtn-paw.css';
import '../../css/b/bcn0mhx1l.css';
import '../../css/s/ssxvwii7s.css';
import '../../css/v/ve8lfus9o.css';
import '../../css/h/hr1s86itx.css';
import '../../css/r/rvxe24bdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mnrtn-paw"/><path class="bcn0mhx1l"/><path class="ssxvwii7s"/><path class="ve8lfus9o"/><path class="hr1s86itx"/><path class="rvxe24bdc"/></g>`,
		"fallback": "biskit:delivery-truck-move",
	});
}

export default Component;
