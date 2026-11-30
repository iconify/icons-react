import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bqd4aleqz.css';
import '../../css/y/y4-u__bpr.css';
import '../../css/o/oddmp6u5n.css';
import '../../css/l/l71lrjbtk.css';
import '../../css/s/s7yu_wb4j.css';
import '../../css/z/zpqeanbke.css';
import '../../css/m/mhc0t8j4j.css';
import '../../css/g/gyhn2rx9u.css';
import '../../css/t/t0r_9sbeh.css';
import '../../css/d/djpoe8q0c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bqd4aleqz"/><path class="y4-u__bpr"/><path class="oddmp6u5n"/><path class="l71lrjbtk"/><path class="s7yu_wb4j"/><path class="zpqeanbke"/><path class="mhc0t8j4j"/><path class="gyhn2rx9u"/><path class="t0r_9sbeh"/><path class="djpoe8q0c"/></g>`,
		"fallback": "kineticons:list-end-duotone",
	});
}

export default Component;
