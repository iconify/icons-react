import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cog8ftb_g.css';
import '../../css/h/ho6ft7bqz.css';
import '../../css/r/rrzohjbez.css';
import '../../css/l/lr02_ebwb.css';
import '../../css/p/pjhp_mbfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cog8ftb_g"/><path class="ho6ft7bqz"/><path class="rrzohjbez"/><path class="lr02_ebwb"/><path class="cog8ftb_g"/><path class="pjhp_mbfh"/></g>`,
		"fallback": "kineticons:parking-meter-duotone",
	});
}

export default Component;
