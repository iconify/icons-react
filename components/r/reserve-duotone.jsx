import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zg1vp6bjg.css';
import '../../css/f/f2pme4bgo.css';
import '../../css/e/eswtx4b2q.css';
import '../../css/y/ylp01-7yc.css';
import '../../css/m/mmm4fms7c.css';
import '../../css/v/vbiigmbdz.css';
import '../../css/g/gu6h8-zye.css';
import '../../css/o/ob1s6ejoo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zg1vp6bjg"/><path class="f2pme4bgo"/><path class="eswtx4b2q"/><path class="ylp01-7yc"/></g><path class="mmm4fms7c"/><path class="vbiigmbdz"/><path class="gu6h8-zye"/><path class="ob1s6ejoo"/></g>`,
		"fallback": "fmicon:reserve-duotone",
	});
}

export default Component;
