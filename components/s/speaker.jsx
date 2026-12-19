import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/zsmtm9bgp.css';
import '../../css/q/q6synmocd.css';
import '../../css/y/y9l8t9bdu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="zsmtm9bgp"/><path class="q6synmocd"/><path class="y9l8t9bdu"/></g>`,
		"fallback": "fmicon:speaker",
	});
}

export default Component;
