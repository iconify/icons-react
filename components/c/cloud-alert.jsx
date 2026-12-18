import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kf2s2_uke.css';
import '../../css/h/haezs7p7l.css';
import '../../css/k/kkcg7cbau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="kf2s2_uke"/><path class="haezs7p7l"/><path class="kkcg7cbau"/></g>`,
		"fallback": "biskit:cloud-alert",
	});
}

export default Component;
