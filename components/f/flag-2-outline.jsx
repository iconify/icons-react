import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vds13so6t.css';
import '../../css/j/jc85j_3mb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vds13so6t"/><path class="jc85j_3mb"/></g>`,
		"fallback": "fmicon:flag-2-outline",
	});
}

export default Component;
