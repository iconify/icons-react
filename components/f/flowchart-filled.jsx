import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/gj6xsnbev.css';
import '../../css/b/bpw_1woau.css';
import '../../css/r/rsqk80boi.css';
import '../../css/b/b4whehnxz.css';
import '../../css/w/wa5s8y9qx.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGYrF9QR5f" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gj6xsnbev"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bpw_1woau"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rsqk80boi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b4whehnxz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wa5s8y9qx"/></g></mask><rect mask="url(#SVGYrF9QR5f)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:flowchart-filled",
	});
}

export default Component;
