import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/vxk290bjn.css';
import '../../css/q/qwf561xeg.css';
import '../../css/k/kl_dtlb3u.css';
import '../../css/y/y9llkhiki.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGL8s5Yccb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vxk290bjn"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qwf561xeg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kl_dtlb3u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y9llkhiki"/></g></mask><rect mask="url(#SVGL8s5Yccb)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:exit-fullscreen-filled",
	});
}

export default Component;
