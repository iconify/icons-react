import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/l_eb4_dpd.css';
import '../../css/g/gb8mhfbtv.css';
import '../../css/s/szudzk31g.css';
import '../../css/r/r-hvfrz-j.css';
import '../../css/g/gd6b29wnq.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG4OBqwdxa" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l_eb4_dpd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gb8mhfbtv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="szudzk31g"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r-hvfrz-j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gd6b29wnq"/></g></mask><rect mask="url(#SVG4OBqwdxa)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:signal-medium-filled",
	});
}

export default Component;
