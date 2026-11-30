import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/l_eb4_dpd.css';
import '../../css/w/wygp9s0in.css';
import '../../css/w/wdgfdtb8y.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGuucpWdJG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l_eb4_dpd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wygp9s0in"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wdgfdtb8y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r-hvfrz-j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gd6b29wnq"/></g></mask><rect mask="url(#SVGuucpWdJG)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:signal-zero-filled",
	});
}

export default Component;
