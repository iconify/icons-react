import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/x7_x56b4n.css';
import '../../css/n/ny42btbek.css';
import '../../css/c/c2d8v1buz.css';
import '../../css/g/golnp5b9e.css';
import '../../css/i/iu9ih40_r.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/x/xbtzhdc8r.css';
import '../../css/w/wsm2i-wmd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGR19LMdAc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="x7_x56b4n"/></mask><g mask="url(#SVGR19LMdAc)"><path class="ny42btbek"/><path class="c2d8v1buz"/><path class="golnp5b9e"/><path class="iu9ih40_r"/><path class="n73pbuwgr"/></g><path class="xbtzhdc8r"/><path class="wsm2i-wmd"/></g>`,
		"fallback": "kineticons:mail-search-filled",
	});
}

export default Component;
