import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/l_eb4_dpd.css';
import '../../css/g/gb8mhfbtv.css';
import '../../css/s/szudzk31g.css';
import '../../css/l/lfe90yj9e.css';
import '../../css/m/mpcfkfweh.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGFTcbLo2G" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l_eb4_dpd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gb8mhfbtv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="szudzk31g"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lfe90yj9e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mpcfkfweh"/></g></mask><rect mask="url(#SVGFTcbLo2G)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:signal-filled",
	});
}

export default Component;
