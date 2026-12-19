import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cu3iv6b-c.css';
import '../../css/f/f1hwuwhil.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cu3iv6b-c"/><path class="f1hwuwhil"/></g>`,
		"fallback": "fmicon:discover-bulk",
	});
}

export default Component;
