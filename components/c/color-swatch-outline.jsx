import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/beugyz7hv.css';
import '../../css/d/dpu6xhbwd.css';
import '../../css/p/pxodmf-ch.css';
import '../../css/l/l76dimbhq.css';
import '../../css/w/wjfbemb1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="beugyz7hv"/><path class="dpu6xhbwd"/><path class="pxodmf-ch"/><path class="l76dimbhq"/><path class="wjfbemb1y"/></g>`,
		"fallback": "fmicon:color-swatch-outline",
	});
}

export default Component;
