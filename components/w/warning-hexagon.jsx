import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/f/f5qyb8bvy.css';
import '../../css/c/cg7vlfvfy.css';
import '../../css/y/ytgi3k7su.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="f5qyb8bvy"/><path class="cg7vlfvfy"/><path class="ytgi3k7su"/></g>`,
		"fallback": "biskit:warning-hexagon",
	});
}

export default Component;
