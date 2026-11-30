import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tifs31qnz.css';
import '../../css/u/u5c5o9bhk.css';
import '../../css/e/e20973bpd.css';
import '../../css/o/oqllb_brw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tifs31qnz"/><path class="u5c5o9bhk"/><path class="e20973bpd"/><path class="oqllb_brw"/></g>`,
		"fallback": "kineticons:text-quote",
	});
}

export default Component;
