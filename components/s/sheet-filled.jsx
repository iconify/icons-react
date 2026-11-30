import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/vum-n6qqs.css';
import '../../css/b/bc2sktwrc.css';
import '../../css/y/y755ikgtb.css';
import '../../css/x/xd1edcc-c.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGjtwficup" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vum-n6qqs"/><path class="bc2sktwrc"/><path class="y755ikgtb"/><path class="xd1edcc-c"/></mask><g mask="url(#SVGjtwficup)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:sheet-filled",
	});
}

export default Component;
