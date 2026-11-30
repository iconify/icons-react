import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/be971hqcu.css';
import '../../css/z/z83o-6b1o.css';
import '../../css/f/f-3wt_1nk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="be971hqcu"/><path class="z83o-6b1o"/><path class="f-3wt_1nk"/></g>`,
		"fallback": "kineticons:wallet-filled",
	});
}

export default Component;
