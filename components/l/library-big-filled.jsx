import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qnztuxeru.css';
import '../../css/j/jm_4_8brz.css';
import '../../css/w/w9hmsn6yf.css';
import '../../css/h/hrxbniblu.css';
import '../../css/n/nm4is61gg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGsJ5qFcKW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qnztuxeru"/></mask><g mask="url(#SVGsJ5qFcKW)"><path class="jm_4_8brz"/><path class="w9hmsn6yf"/><path class="hrxbniblu"/><path class="nm4is61gg"/></g></g>`,
		"fallback": "kineticons:library-big-filled",
	});
}

export default Component;
