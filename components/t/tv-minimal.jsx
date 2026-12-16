import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b2-7rmtdw.css';
import '../../css/a/aq1t7rb3c.css';
import '../../css/q/qmu_pwe3g.css';
import '../../css/e/ehwahacny.css';
import '../../css/f/f7_dydbuo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="b2-7rmtdw wm-shadow"/><path class="aq1t7rb3c"/><path class="qmu_pwe3g"/><path class="ehwahacny"/><path class="f7_dydbuo"/></g>`,
		"fallback": "withicons-retro:tv-minimal",
	});
}

export default Component;
