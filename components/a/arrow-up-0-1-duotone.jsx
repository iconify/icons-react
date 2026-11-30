import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/y/yw227t0mb.css';
import '../../css/w/wd-bv-4yv.css';
import '../../css/b/bewc4obpi.css';
import '../../css/p/pe_oa_bbr.css';
import '../../css/v/vpzi2_bkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="yw227t0mb"/><path class="wd-bv-4yv"/><path class="bewc4obpi"/><path class="pe_oa_bbr"/><path class="vpzi2_bkn"/></g>`,
		"fallback": "kineticons:arrow-up-0-1-duotone",
	});
}

export default Component;
