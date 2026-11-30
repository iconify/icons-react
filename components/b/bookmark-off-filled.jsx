import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/r/rm2zpjphu.css';
import '../../css/f/ftmnlgoyc.css';
import '../../css/e/eft8z1b5u.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/r/rnh7ambao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGinslAbVl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rm2zpjphu"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="ftmnlgoyc"/></g><path class="eft8z1b5u"/><g mask="url(#SVGinslAbVl)"><path class="sxs-rfblv"/></g><path class="rnh7ambao"/></g>`,
		"fallback": "kineticons:bookmark-off-filled",
	});
}

export default Component;
