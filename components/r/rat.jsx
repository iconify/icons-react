import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/x6coc1bfx.css';
import '../../css/h/hitou3hgu.css';
import '../../css/l/lvhtsfbco.css';
import '../../css/k/kspsqgbln.css';
import '../../css/f/fuz6c-7ie.css';
import '../../css/p/pl25dib4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow x6coc1bfx"/><path class="hitou3hgu"/><path class="lvhtsfbco"/><path class="kspsqgbln"/><path class="fuz6c-7ie"/><path class="pl25dib4h"/></g>`,
		"fallback": "withicons-retro:rat",
	});
}

export default Component;
