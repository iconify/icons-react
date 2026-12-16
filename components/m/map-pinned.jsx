import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/d/diu3dsb2c.css';
import '../../css/u/uvprm2b8y.css';
import '../../css/k/kx006prjl.css';
import '../../css/f/fmzyz58wp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG7oIkc70U" x1="9" x2="15" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVG7oIkc70U)" class="diu3dsb2c"/><path class="uvprm2b8y wm-shine"/><path class="kx006prjl wm-shine"/><path class="fmzyz58wp wm-shine"/></g>`,
		"fallback": "withicons-utsav:map-pinned",
	});
}

export default Component;
