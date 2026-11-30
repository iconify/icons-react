import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/klfut613k.css';
import '../../css/v/v5rzo7bnr.css';
import '../../css/e/eeui7s4en.css';
import '../../css/m/m53a-8v-w.css';
import '../../css/i/i00rw8f5h.css';
import '../../css/w/wp-jv374c.css';
import '../../css/q/q3e76ipot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="klfut613k"/><path class="v5rzo7bnr"/><path class="eeui7s4en"/><path class="m53a-8v-w"/><path class="i00rw8f5h"/><path class="wp-jv374c"/><path class="q3e76ipot"/></g>`,
		"fallback": "kineticons:train-track",
	});
}

export default Component;
