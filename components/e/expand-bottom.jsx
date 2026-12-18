import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/yr_trnf9u.css';
import '../../css/p/pc0kf15yo.css';
import '../../css/e/e3o6ilvpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="yr_trnf9u"/><path class="pc0kf15yo"/><path class="e3o6ilvpd"/></g>`,
		"fallback": "biskit:expand-bottom",
	});
}

export default Component;
