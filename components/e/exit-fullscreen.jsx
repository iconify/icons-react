import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vxk290bjn.css';
import '../../css/q/qwf561xeg.css';
import '../../css/k/kl_dtlb3u.css';
import '../../css/y/y9llkhiki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vxk290bjn"/><path class="qwf561xeg"/><path class="kl_dtlb3u"/><path class="y9llkhiki"/></g>`,
		"fallback": "kineticons:exit-fullscreen",
	});
}

export default Component;
