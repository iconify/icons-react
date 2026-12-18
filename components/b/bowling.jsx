import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kmnr8jx4o.css';
import '../../css/s/sn50avbau.css';
import '../../css/g/gcfh-bjar.css';
import '../../css/l/lq0cj6bcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><circle class="kmnr8jx4o"/><path class="sn50avbau"/><path class="gcfh-bjar"/><path class="lq0cj6bcf"/></g>`,
		"fallback": "biskit:bowling",
	});
}

export default Component;
