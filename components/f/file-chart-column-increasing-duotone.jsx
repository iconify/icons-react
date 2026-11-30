import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oge_lhbou.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/v/vvzek9baq.css';
import '../../css/h/h1ts39bqk.css';
import '../../css/j/j3-crg4ji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oge_lhbou"/><path class="oge_lhbou"/><path class="boz1ay-3b"/><path class="vvzek9baq"/><path class="h1ts39bqk"/><path class="j3-crg4ji"/></g>`,
		"fallback": "kineticons:file-chart-column-increasing-duotone",
	});
}

export default Component;
