import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iaras6but.css';
import '../../css/f/fn9p61bsv.css';
import '../../css/u/u88txmbwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iaras6but"/><path class="fn9p61bsv"/><path class="u88txmbwk"/></g>`,
		"fallback": "fmicon:search-favorite-twotone",
	});
}

export default Component;
