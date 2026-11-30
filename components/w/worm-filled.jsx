import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/enuzkdbxk.css';
import '../../css/s/s5f01bbjw.css';
import '../../css/o/oz_xq8bid.css';
import '../../css/z/z_wql7jhm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="enuzkdbxk"/><path class="s5f01bbjw"/><path class="oz_xq8bid"/><path class="z_wql7jhm"/></g>`,
		"fallback": "kineticons:worm-filled",
	});
}

export default Component;
