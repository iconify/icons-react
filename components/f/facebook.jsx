import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/g/gb4jkra2g.css';
import '../../css/o/o6n0eyb7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="gb4jkra2g"/><path class="o6n0eyb7v"/></g>`,
		"fallback": "fmicon:facebook",
	});
}

export default Component;
