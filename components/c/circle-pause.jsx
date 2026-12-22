import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i2_fxjbdp.css';
import '../../css/z/zxayhbk6r.css';
import '../../css/l/l6_gdrbul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="i2_fxjbdp"/><path class="zxayhbk6r"/><path class="l6_gdrbul"/></g>`,
		"fallback": "matita:circle-pause",
	});
}

export default Component;
