import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/h/h5cmjhbkv.css';
import '../../css/q/qa95g-byh.css';
import '../../css/j/jywrvfb9k.css';
import '../../css/r/rvkp3-b2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="h5cmjhbkv"/><path class="qa95g-byh"/><path class="jywrvfb9k"/><path class="rvkp3-b2o"/></g>`,
		"fallback": "biskit:eraser-2",
	});
}

export default Component;
