import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vb6u1lbym.css';
import '../../css/w/wcx5igbpn.css';
import '../../css/s/s2m4occtn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vb6u1lbym"/><path class="wcx5igbpn"/><path class="s2m4occtn"/></g>`,
		"fallback": "matita:camera-off",
	});
}

export default Component;
