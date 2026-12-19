import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dm7cc29ov.css';
import '../../css/k/kf8abc_mb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dm7cc29ov"/><path class="kf8abc_mb"/></g>`,
		"fallback": "fmicon:play-remove-bold",
	});
}

export default Component;
