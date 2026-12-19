import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xjnex_rsu.css';
import '../../css/j/jfe-3hb2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xjnex_rsu"/><path class="jfe-3hb2b"/></g>`,
		"fallback": "fmicon:blend-twotone",
	});
}

export default Component;
