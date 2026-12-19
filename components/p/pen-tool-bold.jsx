import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r422giyxl.css';
import '../../css/e/ej9y5sbgv.css';
import '../../css/o/olmd-obfb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r422giyxl"/><path class="ej9y5sbgv"/><path class="olmd-obfb"/></g>`,
		"fallback": "fmicon:pen-tool-bold",
	});
}

export default Component;
