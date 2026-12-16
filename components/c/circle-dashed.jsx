import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pp783-bfu.css';
import '../../css/l/lq81icb7y.css';
import '../../css/j/j10y_sbul.css';
import '../../css/k/k_sq1bc2u.css';
import '../../css/v/vicc33bvr.css';
import '../../css/a/azx2d2tww.css';
import '../../css/n/nmoa9zh2n.css';
import '../../css/o/o2e_qjbvn.css';
import '../../css/i/iuj9kabsf.css';
import '../../css/w/wafo6vtjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVG1itRtcxy" cx="12" cy="13" r="12" fx="8.8" fy="9.8" gradientUnits="userSpaceOnUse"><stop offset="0" class="pp783-bfu"/><stop offset=".45" class="pp783-bfu"/><stop offset="1" class="lq81icb7y"/></radialGradient><radialGradient id="SVGDOxy3c7p" cx="12" cy="12.6" r="12" fx="12" fy="12.6" gradientUnits="userSpaceOnUse"><stop offset="0" class="j10y_sbul"/><stop offset=".55" class="k_sq1bc2u"/><stop offset="1" class="vicc33bvr"/></radialGradient></defs><path fill="url(#SVGDOxy3c7p)" class="azx2d2tww wm-deco"/><path class="nmoa9zh2n wm-shadow"/><path class="o2e_qjbvn wm-k"/><path stroke="url(#SVG1itRtcxy)" class="iuj9kabsf wm-k"/><path class="wafo6vtjq wm-shine"/></g>`,
		"fallback": "withicons-halloween:circle-dashed",
	});
}

export default Component;
