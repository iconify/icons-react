import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/t2o5z2bej.css';
import '../../css/t/tee3b-ble.css';
import '../../css/b/bl1_gunxq.css';
import '../../css/n/nk554-btd.css';
import '../../css/k/kk3-9ab_p.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG0JUpFcxf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t2o5z2bej"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tee3b-ble"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bl1_gunxq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nk554-btd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kk3-9ab_p"/></g></mask><rect mask="url(#SVG0JUpFcxf)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:list-collapse-filled",
	});
}

export default Component;
