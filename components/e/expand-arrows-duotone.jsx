import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yfi0to6nz.css';
import '../../css/u/u9pbtbpym.css';
import '../../css/b/blpwvccsq.css';
import '../../css/k/kdcj6j7no.css';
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
		"content": `<g class="dt0cm9dhy"><path class="yfi0to6nz"/><path class="u9pbtbpym"/><path class="blpwvccsq"/><path class="kdcj6j7no"/><path class="qtj-xccdg"/><path class="ijmlacb2n"/><path class="sie-zsbta"/><path class="fsv7g_bbj"/></g>`,
		"fallback": "kineticons:expand-arrows-duotone",
	});
}

export default Component;
