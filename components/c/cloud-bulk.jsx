import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r4tc6ybzd.css';
import '../../css/x/x2ucgoica.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r4tc6ybzd"/><path class="x2ucgoica"/></g>`,
		"fallback": "fmicon:cloud-bulk",
	});
}

export default Component;
