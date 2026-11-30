import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/loc1pj9gt.css';
import '../../css/b/bkfa3dbff.css';
import '../../css/p/pwkfbebhy.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGJt6L9DCH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="loc1pj9gt"/><path class="bkfa3dbff"/><path class="pwkfbebhy"/></mask><g mask="url(#SVGJt6L9DCH)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:menu-square-filled",
	});
}

export default Component;
