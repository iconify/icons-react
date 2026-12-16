import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zhnojdbpi.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c6x0vbbwk.css';
import '../../css/x/xa53su97y.css';
import '../../css/j/j9ockibvs.css';
import '../../css/o/o41k_z7_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary zhnojdbpi"/><g class="dt0cm9dhy primary"><path class="c6x0vbbwk"/><path class="xa53su97y"/><path class="j9ockibvs"/><path class="o41k_z7_s"/></g>`,
		"fallback": "iconaut:video-user-duo",
	});
}

export default Component;
