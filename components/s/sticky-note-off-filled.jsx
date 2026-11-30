import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/j8u59ubth.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/c/c7g2pxb0a.css';
import '../../css/k/kiebobive.css';
import '../../css/z/zmuljubko.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/a/an4tzacky.css';
import '../../css/j/j20ig_gnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGS8C4deRk" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="j8u59ubth"/><path class="uo2gp_b6b"/></mask><mask id="SVG2cTBfH5M" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="c7g2pxb0a"/></mask><g mask="url(#SVGS8C4deRk)"><path class="kiebobive"/></g><g mask="url(#SVG2cTBfH5M)"><path class="zmuljubko"/></g><g mask="url(#SVG2cTBfH5M)"><path class="sxs-rfblv"/></g><path class="an4tzacky"/><path class="j20ig_gnv"/></g>`,
		"fallback": "kineticons:sticky-note-off-filled",
	});
}

export default Component;
