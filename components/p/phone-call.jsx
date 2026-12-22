import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/u8snxzbee.css';
import '../../css/e/e_gbr-wzz.css';
import '../../css/c/cbf9dg3-f.css';
import '../../css/i/imgdvhqou.css';
import '../../css/x/xawbbvbko.css';
import '../../css/r/rd08s0dse.css';
import '../../css/e/ex_da8bhe.css';
import '../../css/o/o_xx4ta5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="u8snxzbee"/><path class="e_gbr-wzz"/><path class="cbf9dg3-f"/><path class="imgdvhqou"/><path class="xawbbvbko"/><path class="rd08s0dse"/><path class="ex_da8bhe"/><path class="o_xx4ta5v"/></g>`,
		"fallback": "matita:phone-call",
	});
}

export default Component;
