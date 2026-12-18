import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mfmmdobht.css';
import '../../css/h/hmzag8bwk.css';
import '../../css/o/ok3k4mjef.css';
import '../../css/j/j0zq68b4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mfmmdobht"/><path class="hmzag8bwk"/><path class="ok3k4mjef"/><path class="j0zq68b4b"/></g>`,
		"fallback": "kubai-line:pizza",
	});
}

export default Component;
