import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxmf5gtzp.css';
import '../../css/c/cj573-bpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pxmf5gtzp"/><path class="cj573-bpz"/></g>`,
		"fallback": "fmicon:copyright-broken",
	});
}

export default Component;
