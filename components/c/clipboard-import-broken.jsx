import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/psxdvqblc.css';
import '../../css/f/fjbh6lfwq.css';
import '../../css/v/v40plcb0o.css';
import '../../css/y/ydkw3d61g.css';
import '../../css/k/k5t4u-boh.css';
import '../../css/e/eb1vgebrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="psxdvqblc"/><path class="fjbh6lfwq"/><path class="v40plcb0o"/><path class="ydkw3d61g"/><path class="k5t4u-boh"/><path class="eb1vgebrr"/></g>`,
		"fallback": "fmicon:clipboard-import-broken",
	});
}

export default Component;
