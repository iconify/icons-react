import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pw54dpajh.css';
import '../../css/t/t7fy9xbmc.css';
import '../../css/g/g-j9dsueb.css';
import '../../css/p/p6ms0lbdw.css';
import '../../css/b/bod4n0b3z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGc8Jljetd" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pw54dpajh"/></mask><g mask="url(#SVGc8Jljetd)"><path class="t7fy9xbmc"/></g><path class="g-j9dsueb"/><path class="p6ms0lbdw"/><path class="bod4n0b3z"/></g>`,
		"fallback": "kineticons:bed-double-filled",
	});
}

export default Component;
