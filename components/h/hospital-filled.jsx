import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/oiz56qbex.css';
import '../../css/h/hnzshmbtp.css';
import '../../css/z/zn0wl8guj.css';
import '../../css/j/jkmyuybhc.css';
import '../../css/b/bs7qipb-w.css';
import '../../css/i/iosag-ytp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGT8nt1bMI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oiz56qbex"/><path class="hnzshmbtp"/><path class="zn0wl8guj"/></mask><g mask="url(#SVGT8nt1bMI)"><path class="jkmyuybhc"/></g><path class="bs7qipb-w"/><path class="iosag-ytp"/></g>`,
		"fallback": "kineticons:hospital-filled",
	});
}

export default Component;
