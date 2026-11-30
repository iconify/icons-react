import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/vhf3_kexp.css';
import '../../css/y/yd4qsui5t.css';
import '../../css/r/r92ux-bii.css';
import '../../css/o/o-36rtbpi.css';
import '../../css/n/nr_c3bb1l.css';
import '../../css/p/pvig-xbau.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGlcJdydUB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vhf3_kexp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yd4qsui5t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r92ux-bii"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="o-36rtbpi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nr_c3bb1l"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pvig-xbau"/></g></mask><rect mask="url(#SVGlcJdydUB)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chart-no-axes-combined-filled",
	});
}

export default Component;
