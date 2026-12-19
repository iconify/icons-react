import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6n7cp__x.css';
import '../../css/l/l8p1_hb-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v6n7cp__x"/><path class="l8p1_hb-j"/></g>`,
		"fallback": "fmicon:battery-empty-broken",
	});
}

export default Component;
