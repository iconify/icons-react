import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dzg6xxbtl.css';
import '../../css/u/u8jz3xbbl.css';
import '../../css/p/p0rqh8ddc.css';
import '../../css/l/l-4boj7cl.css';
import '../../css/o/ogac021hk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG3iMXtclt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dzg6xxbtl"/><path class="u8jz3xbbl"/></mask><g mask="url(#SVG3iMXtclt)"><path class="p0rqh8ddc"/></g><path class="l-4boj7cl"/><path class="ogac021hk"/></g>`,
		"fallback": "kineticons:map-minus-filled",
	});
}

export default Component;
