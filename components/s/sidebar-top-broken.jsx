import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uq9w5330v.css';
import '../../css/a/agz48nbeh.css';
import '../../css/u/upbek-yiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uq9w5330v"/><path class="agz48nbeh"/><path class="upbek-yiw"/></g>`,
		"fallback": "fmicon:sidebar-top-broken",
	});
}

export default Component;
