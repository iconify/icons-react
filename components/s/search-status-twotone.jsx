import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iaras6but.css';
import '../../css/u/u88txmbwk.css';
import '../../css/i/il4crybxl.css';
import '../../css/j/j4ct5m05n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iaras6but"/><path class="u88txmbwk"/><path class="il4crybxl"/><path class="j4ct5m05n"/></g>`,
		"fallback": "fmicon:search-status-twotone",
	});
}

export default Component;
