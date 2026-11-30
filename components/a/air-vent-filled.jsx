import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jjgzok3je.css';
import '../../css/x/x1lporb5c.css';
import '../../css/s/s-ginubjn.css';
import '../../css/n/nra-g8b4m.css';
import '../../css/x/x-g2m3u4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGb43jccGI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jjgzok3je"/></mask><g mask="url(#SVGb43jccGI)"><path class="x1lporb5c"/></g><path class="s-ginubjn"/><path class="nra-g8b4m"/><path class="x-g2m3u4m"/></g>`,
		"fallback": "kineticons:air-vent-filled",
	});
}

export default Component;
