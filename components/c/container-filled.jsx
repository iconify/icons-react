import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/tsd990rga.css';
import '../../css/z/zbhobnbzr.css';
import '../../css/l/lqrga63fm.css';
import '../../css/i/icj8su-oc.css';
import '../../css/m/m6d20mb0o.css';
import '../../css/y/ylj9ssb8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGBcVqoeTE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tsd990rga"/><path class="zbhobnbzr"/><path class="lqrga63fm"/><path class="icj8su-oc"/></mask><g mask="url(#SVGBcVqoeTE)"><path class="m6d20mb0o"/><path class="ylj9ssb8i"/></g></g>`,
		"fallback": "kineticons:container-filled",
	});
}

export default Component;
