import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f_lg2lbcd.css';
import '../../css/t/t_uq9obbi.css';
import '../../css/g/gq1b-ac7d.css';
import '../../css/m/m3zvokbdv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f_lg2lbcd"/><path class="t_uq9obbi"/></g><path class="gq1b-ac7d"/><path class="m3zvokbdv"/></g>`,
		"fallback": "fmicon:archive-minus-duotone",
	});
}

export default Component;
