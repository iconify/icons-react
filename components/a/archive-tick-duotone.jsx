import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jerwjrbqf.css';
import '../../css/j/jnfc2_c2j.css';
import '../../css/m/m3zvokbdv.css';
import '../../css/u/urivctbmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jerwjrbqf"/><path class="jnfc2_c2j"/></g><path class="m3zvokbdv"/><path class="urivctbmj"/></g>`,
		"fallback": "fmicon:archive-tick-duotone",
	});
}

export default Component;
