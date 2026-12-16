import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j10y_sbul.css';
import '../../css/k/k_sq1bc2u.css';
import '../../css/v/vicc33bvr.css';
import '../../css/z/z7_e88ivb.css';
import '../../css/h/hlq_ssbnu.css';
import '../../css/a/azx2d2tww.css';
import '../../css/v/vre952b8f.css';
import '../../css/w/wus785f2e.css';
import '../../css/k/kgv53hyqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGzpx0gckj" cx="12" cy="12.6" r="12" gradientUnits="userSpaceOnUse"><stop offset="0" class="j10y_sbul"/><stop offset=".55" class="k_sq1bc2u"/><stop offset="1" class="vicc33bvr"/></radialGradient><radialGradient id="SVGGVZ8wb3z" cx="11.95" cy="13.56" r="13.27" fx="9.28" fy="8.33" gradientUnits="userSpaceOnUse"><stop offset="0" class="z7_e88ivb"/><stop offset=".45" class="z7_e88ivb"/><stop offset="1" class="hlq_ssbnu"/></radialGradient></defs><path fill="url(#SVGzpx0gckj)" class="azx2d2tww wm-deco"/><path class="vre952b8f wm-shadow"/><path fill="url(#SVGGVZ8wb3z)" class="wm-k wus785f2e"/><path class="kgv53hyqx wm-shine"/></g>`,
		"fallback": "withicons-halloween:person-dancing",
	});
}

export default Component;
