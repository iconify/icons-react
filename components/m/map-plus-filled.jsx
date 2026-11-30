import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/k/kqah0fb1n.css';
import '../../css/u/u8jz3xbbl.css';
import '../../css/p/pikql1bwo.css';
import '../../css/c/cor5thp5x.css';
import '../../css/e/e68h271iz.css';
import '../../css/o/ogac021hk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbdMNKcsX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="kqah0fb1n"/><path class="u8jz3xbbl"/></mask><g mask="url(#SVGbdMNKcsX)"><path class="pikql1bwo"/></g><path class="cor5thp5x"/><path class="e68h271iz"/><path class="ogac021hk"/></g>`,
		"fallback": "kineticons:map-plus-filled",
	});
}

export default Component;
