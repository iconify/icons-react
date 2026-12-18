import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/m/m1jw2lb7k.css';
import '../../css/v/vo0qp8q-f.css';
import '../../css/q/q_8zq0bfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="m1jw2lb7k"/><path class="vo0qp8q-f"/><path class="q_8zq0bfe"/></g>`,
		"fallback": "biskit:sun-ai",
	});
}

export default Component;
