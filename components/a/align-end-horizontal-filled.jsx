import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vs_t_ccdi.css';
import '../../css/q/q7o1uew9o.css';
import '../../css/k/km57wsbmh.css';
import '../../css/r/rzj8vsk3e.css';
import '../../css/c/czeiw6b4w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vs_t_ccdi"/><path class="q7o1uew9o"/><path class="km57wsbmh"/><path class="rzj8vsk3e"/><path class="czeiw6b4w"/></g>`,
		"fallback": "kineticons:align-end-horizontal-filled",
	});
}

export default Component;
