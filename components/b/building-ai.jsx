import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lc-18vb5m.css';
import '../../css/e/ecgi1jbpx.css';
import '../../css/k/kpek21e6a.css';
import '../../css/q/q3az-3b5r.css';
import '../../css/j/j0kjb6nkb.css';
import '../../css/r/rv8l04xyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="lc-18vb5m"/><path class="ecgi1jbpx"/><path class="kpek21e6a"/><path class="q3az-3b5r"/><path class="j0kjb6nkb"/><path class="rv8l04xyj"/></g>`,
		"fallback": "kubai-line:building-ai",
	});
}

export default Component;
