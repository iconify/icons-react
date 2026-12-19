import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x6d8uwmur.css';
import '../../css/j/j2w047pqg.css';
import '../../css/j/jah98kbdk.css';
import '../../css/m/mz1fjac3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x6d8uwmur"/><path class="j2w047pqg"/><path class="jah98kbdk"/><path class="mz1fjac3n"/></g>`,
		"fallback": "fmicon:user-cirlce-add-bulk",
	});
}

export default Component;
