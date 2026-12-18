import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iup1y-j9f.css';
import '../../css/m/mu2ww_ldg.css';
import '../../css/k/kva043bzk.css';
import '../../css/q/qehf1ob6c.css';
import '../../css/z/zn4dpvbdz.css';
import '../../css/n/nk0srhb2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iup1y-j9f"/><path class="mu2ww_ldg"/><path class="kva043bzk"/><path class="qehf1ob6c"/><path class="zn4dpvbdz"/><path class="nk0srhb2w"/></g>`,
		"fallback": "biskit:desktop-monitor-camera",
	});
}

export default Component;
