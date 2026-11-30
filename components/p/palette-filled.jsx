import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/ttrxdubnd.css';
import '../../css/k/kw3oxob1m.css';
import '../../css/y/ydpdmebmh.css';
import '../../css/s/sp_dpobvn.css';
import '../../css/m/mczw11b1c.css';
import '../../css/b/bjlh-gb_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGopDkCciW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ttrxdubnd"/><path class="kw3oxob1m"/><path class="ydpdmebmh"/><path class="sp_dpobvn"/></mask><g mask="url(#SVGopDkCciW)"><path class="mczw11b1c"/><path class="bjlh-gb_p"/></g></g>`,
		"fallback": "kineticons:palette-filled",
	});
}

export default Component;
