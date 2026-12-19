import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/y/ymzvl2bsz.css';
import '../../css/m/mya_z5bet.css';
import '../../css/d/dpqu77bsh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="ymzvl2bsz"/></g><path class="mya_z5bet"/><path class="dpqu77bsh"/></g>`,
		"fallback": "fmicon:add-duotone",
	});
}

export default Component;
