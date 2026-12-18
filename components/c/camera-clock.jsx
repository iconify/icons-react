import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l7etk_afd.css';
import '../../css/s/s8on5bccf.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l7etk_afd"/><path class="s8on5bccf"/><path class="am7e-zb7u"/></g>`,
		"fallback": "nodo:camera-clock",
	});
}

export default Component;
