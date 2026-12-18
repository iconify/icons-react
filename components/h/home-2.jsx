import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/g/gj1hex0jf.css';
import '../../css/g/goyhbhboa.css';
import '../../css/c/c2lv61b_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="gj1hex0jf"/><path class="goyhbhboa"/><path class="c2lv61b_i"/></g>`,
		"fallback": "biskit:home-2",
	});
}

export default Component;
