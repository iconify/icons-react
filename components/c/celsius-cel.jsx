import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/f-sq8mb_u.css';
import '../../css/g/g4-95xbza.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="f-sq8mb_u"/><path class="g4-95xbza"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:celsius-cel",
	});
}

export default Component;
