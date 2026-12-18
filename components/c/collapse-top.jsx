import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/yr_trnf9u.css';
import '../../css/p/pc0kf15yo.css';
import '../../css/o/on3vlub8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="yr_trnf9u"/><path class="pc0kf15yo"/><path class="on3vlub8q"/></g>`,
		"fallback": "biskit:collapse-top",
	});
}

export default Component;
