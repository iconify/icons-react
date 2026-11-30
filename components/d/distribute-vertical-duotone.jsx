import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c2aa_qliq.css';
import '../../css/r/rhhb8cc0g.css';
import '../../css/n/nsb7lyblk.css';
import '../../css/d/d5dz69etl.css';
import '../../css/w/wc2lv1bjr.css';
import '../../css/p/piegd6z1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c2aa_qliq"/><path class="rhhb8cc0g"/><path class="nsb7lyblk"/><path class="d5dz69etl"/><path class="wc2lv1bjr"/><path class="piegd6z1u"/><path class="c2aa_qliq"/><path class="rhhb8cc0g"/></g>`,
		"fallback": "kineticons:distribute-vertical-duotone",
	});
}

export default Component;
