import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wvo7txbkg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/x/xn4zvpbmt.css';
import '../../css/d/dv6re0b-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wvo7txbkg"/><g class="n52mgrb1s"><path class="xn4zvpbmt"/><path class="dv6re0b-t"/></g></g>`,
		"fallback": "fmicon:add-circle-twotone",
	});
}

export default Component;
