import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/sx7ks_bew.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/n/n7l95_b9w.css';
import '../../css/f/fg9nxhbhw.css';
import '../../css/r/rt7iyh-yh.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGjxniGMUp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sx7ks_bew"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xhoh5ub6f"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n7l95_b9w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fg9nxhbhw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rt7iyh-yh"/></g></mask><rect mask="url(#SVGjxniGMUp)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:ship-cargo-filled",
	});
}

export default Component;
