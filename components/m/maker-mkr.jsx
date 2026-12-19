import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/z/z_v35lb1h.css';
import '../../css/c/czbblgb6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><path class="z_v35lb1h"/><path class="czbblgb6k"/></g>`,
		"fallback": "fmicon:maker-mkr",
	});
}

export default Component;
