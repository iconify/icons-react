import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/p/pk_defboq.css';
import '../../css/d/dx_0_5bgb.css';
import '../../css/d/d7bbvqj3f.css';
import '../../css/x/xfr42pfda.css';
import '../../css/q/qg2mbsk3f.css';
import '../../css/w/wrdwhbk_e.css';
import '../../css/h/hiqvvfbef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="pk_defboq"/><path class="dx_0_5bgb"/><path class="d7bbvqj3f"/><path class="xfr42pfda"/><path class="qg2mbsk3f"/><path class="wrdwhbk_e"/><path class="hiqvvfbef"/></g>`,
		"fallback": "kineticons:usb-duotone",
	});
}

export default Component;
