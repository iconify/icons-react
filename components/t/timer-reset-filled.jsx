import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/k6c3mtgma.css';
import '../../css/r/rbxzdccul.css';
import '../../css/c/cn7uazbij.css';
import '../../css/h/hh02tz73t.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG2K5V2bOy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k6c3mtgma"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rbxzdccul"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cn7uazbij"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hh02tz73t"/></g></mask><rect mask="url(#SVG2K5V2bOy)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:timer-reset-filled",
	});
}

export default Component;
