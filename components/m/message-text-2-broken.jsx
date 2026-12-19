import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p1dxnpbmk.css';
import '../../css/y/y6jd_9hdv.css';
import '../../css/u/u9ry8ekqp.css';
import '../../css/s/sp3brcchx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p1dxnpbmk"/><path class="y6jd_9hdv"/><path class="u9ry8ekqp"/><path class="sp3brcchx"/></g>`,
		"fallback": "fmicon:message-text-2-broken",
	});
}

export default Component;
