import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xurfoon0b.css';
import '../../css/d/dbby3abrr.css';
import '../../css/m/mo5ytbb9i.css';
import '../../css/p/pafcu3xac.css';
import '../../css/z/zi6e_ho2d.css';
import '../../css/q/qob971b-p.css';
import '../../css/g/gw9_z8x-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wm-k xurfoon0b"/><path class="dbby3abrr wm-deco"/><path class="mo5ytbb9i wm-k"/><path class="pafcu3xac wm-k"/><path class="wm-shadow zi6e_ho2d"/><path class="qob971b-p wm-shine"/><path class="gw9_z8x-d wm-shine"/></g>`,
		"fallback": "withicons-valentine:egg-fried",
	});
}

export default Component;
