import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/alq4k13hn.css';
import '../../css/i/i-2qpydye.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVG3c9y5b9B" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="alq4k13hn"/><path class="i-2qpydye"/></mask><g mask="url(#SVG3c9y5b9B)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:square-letter-a-filled",
	});
}

export default Component;
