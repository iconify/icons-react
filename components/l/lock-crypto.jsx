import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g65xvkbzb.css';
import '../../css/x/xhpsq0tmm.css';
import '../../css/v/vspyvacpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g65xvkbzb"/><path class="xhpsq0tmm"/><path class="vspyvacpy"/></g>`,
		"fallback": "biskit:lock-crypto",
	});
}

export default Component;
