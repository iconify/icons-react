import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qtj-xccdg.css';
import '../../css/i/ijmlacb2n.css';
import '../../css/s/sie-zsbta.css';
import '../../css/f/fsv7g_bbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qtj-xccdg"/><path class="ijmlacb2n"/><path class="sie-zsbta"/><path class="fsv7g_bbj"/></g>`,
		"fallback": "kineticons:expand-arrows",
	});
}

export default Component;
