import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/b/bcidtwo-b.css';
import '../../css/e/e21l9lblv.css';
import '../../css/r/rq2c39pdy.css';
import '../../css/e/ed0rbu8on.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="bcidtwo-b"/><path class="e21l9lblv"/><path class="rq2c39pdy"/><path class="ed0rbu8on"/></g>`,
		"fallback": "fmicon:flash",
	});
}

export default Component;
