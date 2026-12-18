import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/c/cwa4l9h-e.css';
import '../../css/x/xy325ib_m.css';
import '../../css/e/e6xhypi4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="cwa4l9h-e"/><path class="xy325ib_m"/><path class="e6xhypi4m"/></g>`,
		"fallback": "biskit:ghost",
	});
}

export default Component;
