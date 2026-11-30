import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qih5d1i7e.css';
import '../../css/t/t1fr_sewh.css';
import '../../css/t/til-9bcry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="qih5d1i7e"/><path class="t1fr_sewh"/><path class="til-9bcry"/></g>`,
		"fallback": "kubai-line:bacteria",
	});
}

export default Component;
