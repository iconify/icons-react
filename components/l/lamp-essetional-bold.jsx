import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cns9t8b5e.css';
import '../../css/y/ykyaglshq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cns9t8b5e"/><path class="ykyaglshq"/></g>`,
		"fallback": "fmicon:lamp-essetional-bold",
	});
}

export default Component;
