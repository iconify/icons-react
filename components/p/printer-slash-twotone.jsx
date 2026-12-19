import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ot_fsks8w.css';
import '../../css/a/a9270yd7c.css';
import '../../css/o/otevhbj2c.css';
import '../../css/w/wx9dkhb4e.css';
import '../../css/p/p7fdmab5m.css';
import '../../css/q/qz1wlw9mb.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ot_fsks8w"/><path class="a9270yd7c"/><path class="otevhbj2c"/><path class="wx9dkhb4e"/><path class="p7fdmab5m"/><path class="qz1wlw9mb"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:printer-slash-twotone",
	});
}

export default Component;
