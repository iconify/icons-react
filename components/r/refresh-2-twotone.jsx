import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmb9r0brm.css';
import '../../css/y/y_szfh_vf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xmb9r0brm"/><path class="y_szfh_vf"/></g>`,
		"fallback": "fmicon:refresh-2-twotone",
	});
}

export default Component;
