import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/k3i_ug0gn.css';
import '../../css/x/xw5ekgbyx.css';
import '../../css/k/kx15yq6yr.css';
import '../../css/d/dsgz-6lpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="k3i_ug0gn"/><path class="xw5ekgbyx"/><path class="kx15yq6yr"/><path class="dsgz-6lpd"/></g>`,
		"fallback": "biskit:pyramid",
	});
}

export default Component;
