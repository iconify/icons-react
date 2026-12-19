import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y1v86abpj.css';
import '../../css/s/sugtx2bid.css';
import '../../css/u/uzmclv6tb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y1v86abpj"/><rect class="sugtx2bid"/><path class="uzmclv6tb"/></g>`,
		"fallback": "siunta:scan-package",
	});
}

export default Component;
