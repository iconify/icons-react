import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nfslp0bnd.css';
import '../../css/t/t5nauobqr.css';
import '../../css/x/xooopkf4h.css';
import '../../css/o/om8y_zbjo.css';
import '../../css/q/qi35vjb8z.css';
import '../../css/j/jzw3x1bvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nfslp0bnd"/><path class="t5nauobqr"/><path class="xooopkf4h"/><path class="om8y_zbjo"/><path class="qi35vjb8z"/><path class="jzw3x1bvx"/></g>`,
		"fallback": "fmicon:gps-bulk",
	});
}

export default Component;
