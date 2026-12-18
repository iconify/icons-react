import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kauca5beq.css';
import '../../css/f/f5qyb8bvy.css';
import '../../css/c/cg7vlfvfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="kauca5beq"/><path class="f5qyb8bvy"/><path class="cg7vlfvfy"/></g>`,
		"fallback": "biskit:warning-circle",
	});
}

export default Component;
