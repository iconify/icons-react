import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sbnabbcrz.css';
import '../../css/b/bob0k7xyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sbnabbcrz"/><path class="bob0k7xyq"/></g>`,
		"fallback": "fmicon:eos-eos-outline",
	});
}

export default Component;
