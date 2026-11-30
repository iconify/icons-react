import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w3ezei68t.css';
import '../../css/r/riirrc-fk.css';
import '../../css/l/l0sdepzth.css';
import '../../css/e/ezzhmbj5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGNzda0llI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w3ezei68t"/><path class="riirrc-fk"/></mask><g mask="url(#SVGNzda0llI)"><path class="l0sdepzth"/><path class="ezzhmbj5r"/></g></g>`,
		"fallback": "kineticons:shield-x-filled",
	});
}

export default Component;
