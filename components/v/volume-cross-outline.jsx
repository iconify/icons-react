import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s_e71_j5y.css';
import '../../css/z/zns36p_jg.css';
import '../../css/b/bawt9bcgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s_e71_j5y"/><path class="zns36p_jg"/><path class="bawt9bcgg"/></g>`,
		"fallback": "fmicon:volume-cross-outline",
	});
}

export default Component;
