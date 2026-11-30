import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cextewm6n.css';
import '../../css/z/zisxf-bxi.css';
import '../../css/k/k1uo7ob9t.css';
import '../../css/q/qkwx3ebbt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="cextewm6n"/><path class="zisxf-bxi"/><path class="k1uo7ob9t"/><path class="qkwx3ebbt"/></g>`,
		"fallback": "kubai-line:message-circle",
	});
}

export default Component;
