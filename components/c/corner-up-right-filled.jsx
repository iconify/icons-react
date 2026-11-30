import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/e/enkbw2bag.css';
import '../../css/x/xm9pk0bcv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG8e8wAbPD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="enkbw2bag"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xm9pk0bcv"/></g></mask><rect mask="url(#SVG8e8wAbPD)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:corner-up-right-filled",
	});
}

export default Component;
