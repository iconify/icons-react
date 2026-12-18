import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/ktwy8yb3j.css';
import '../../css/i/iqhbohbfd.css';
import '../../css/h/haezs7p7l.css';
import '../../css/d/d2pxw1d9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="ktwy8yb3j"/><path class="iqhbohbfd"/><path class="haezs7p7l"/><path class="d2pxw1d9w"/></g>`,
		"fallback": "biskit:cloud-check",
	});
}

export default Component;
