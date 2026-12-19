import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vnzupigav.css';
import '../../css/y/ymrzqjbar.css';
import '../../css/p/p6c95tbxe.css';
import '../../css/o/o-r3v3b_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vnzupigav"/><path class="ymrzqjbar"/><path class="p6c95tbxe"/><path class="o-r3v3b_f"/></g>`,
		"fallback": "fmicon:ranking-bulk",
	});
}

export default Component;
