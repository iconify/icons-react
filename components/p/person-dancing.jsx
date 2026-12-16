import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/b/bh39e-qlq.css';
import '../../css/h/hys-hcjei.css';
import '../../css/o/o0qldqb4g.css';
import '../../css/c/cpoizab9p.css';
import '../../css/t/tazw7ublx.css';
import '../../css/u/ubi8tubfb.css';
import '../../css/g/ga29ns2qe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGIH03dBuc" x1="10" x2="14" y1="2" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="bh39e-qlq wm-k"/><circle class="hys-hcjei wm-k"/><path class="o0qldqb4g wm-deco"/><circle fill="url(#SVGIH03dBuc)" class="cpoizab9p wm-k"/><path class="tazw7ublx wm-k"/><path stroke="url(#SVGIH03dBuc)" class="ubi8tubfb wm-k"/><circle class="ga29ns2qe wm-shine"/></g>`,
		"fallback": "withicons-valentine:person-dancing",
	});
}

export default Component;
