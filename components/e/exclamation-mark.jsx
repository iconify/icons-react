import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/x/xg8__3z6s.css';
import '../../css/l/l5iagcc1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="xg8__3z6s"/><path class="l5iagcc1q"/></g>`,
		"fallback": "biskit:exclamation-mark",
	});
}

export default Component;
