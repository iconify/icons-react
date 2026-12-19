import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yqyfoxgwh.css';
import '../../css/s/s06gzxs0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yqyfoxgwh"/><path class="s06gzxs0y"/></g>`,
		"fallback": "fmicon:send-2-broken",
	});
}

export default Component;
