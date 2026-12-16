import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/aari7ytrg.css';
import '../../css/i/i5hlkccea.css';
import '../../css/r/ryr3tuhtm.css';
import '../../css/q/qlacsrbjx.css';
import '../../css/b/b_yksfrim.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="aari7ytrg wm-shadow"/><path class="i5hlkccea"/><path class="ryr3tuhtm"/><path class="qlacsrbjx"/><path class="b_yksfrim"/></g>`,
		"fallback": "withicons-retro:elephant",
	});
}

export default Component;
