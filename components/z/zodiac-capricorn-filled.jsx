import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/i/i_08z5brl.css';
import '../../css/g/gf8znqx8k.css';
import '../../css/s/srjde3olc.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGWuXnhc3a" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="i_08z5brl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gf8znqx8k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="srjde3olc"/></g></mask><rect mask="url(#SVGWuXnhc3a)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:zodiac-capricorn-filled",
	});
}

export default Component;
