import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wl_38cf-r.css';
import '../../css/r/ry3iv-6lf.css';
import '../../css/u/u4hebrb6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wl_38cf-r"/><path class="ry3iv-6lf"/><path class="u4hebrb6g"/></g>`,
		"fallback": "fmicon:edit-twotone",
	});
}

export default Component;
