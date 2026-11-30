import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/r/rsqk80boi.css';
import '../../css/b/b4whehnxz.css';
import '../../css/w/wa5s8y9qx.css';
import '../../css/r/rph9gkbhw.css';
import '../../css/n/n6f1xybpw.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGObnFB6nj" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rsqk80boi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b4whehnxz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wa5s8y9qx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rph9gkbhw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n6f1xybpw"/></g></mask><rect mask="url(#SVGObnFB6nj)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:network-filled",
	});
}

export default Component;
