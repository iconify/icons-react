import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hvg4zpckf.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k919_h8-x.css';
import '../../css/b/bqy2wmbhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hvg4zpckf secondary"/><g class="dt0cm9dhy primary"><path class="k919_h8-x"/><path class="bqy2wmbhk"/></g>`,
		"fallback": "iconaut:gamepad-directional-duo",
	});
}

export default Component;
