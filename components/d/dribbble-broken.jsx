import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z1f0cedai.css';
import '../../css/b/byev4zbnv.css';
import '../../css/h/h1x_09bzj.css';
import '../../css/d/d-r9l4d2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z1f0cedai"/><path class="byev4zbnv"/><path class="h1x_09bzj"/><path class="d-r9l4d2j"/></g>`,
		"fallback": "fmicon:dribbble-broken",
	});
}

export default Component;
