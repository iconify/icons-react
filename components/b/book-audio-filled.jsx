import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w39mj221z.css';
import '../../css/l/lv02s_jhk.css';
import '../../css/w/wcge3qbdv.css';
import '../../css/y/y0_15_1dp.css';
import '../../css/o/ot8yzyb7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG6sZ4EcYY" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w39mj221z"/><path class="lv02s_jhk"/><path class="wcge3qbdv"/></mask><g mask="url(#SVG6sZ4EcYY)"><path class="y0_15_1dp"/></g><path class="ot8yzyb7e"/></g>`,
		"fallback": "kineticons:book-audio-filled",
	});
}

export default Component;
