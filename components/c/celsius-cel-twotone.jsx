import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/as59lcbbi.css';
import '../../css/i/iju6wrbyj.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="as59lcbbi"/><path class="iju6wrbyj"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:celsius-cel-twotone",
	});
}

export default Component;
