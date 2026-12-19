import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/upbek-yiw.css';
import '../../css/s/s0nimabca.css';
import '../../css/k/k6-f20biu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="upbek-yiw"/><path class="s0nimabca"/><path class="k6-f20biu"/></g>`,
		"fallback": "fmicon:sidebar-right-broken",
	});
}

export default Component;
