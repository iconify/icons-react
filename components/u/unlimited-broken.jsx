import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dvnr58blb.css';
import '../../css/f/fwdp-oegk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dvnr58blb"/><path class="fwdp-oegk"/></g>`,
		"fallback": "fmicon:unlimited-broken",
	});
}

export default Component;
