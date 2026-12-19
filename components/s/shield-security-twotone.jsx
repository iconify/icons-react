import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nporhcc9l.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/z/zn7ws3ptl.css';
import '../../css/i/i6z4bnbgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nporhcc9l"/><g class="fj-6xh4wb"><path class="zn7ws3ptl"/><path class="i6z4bnbgg"/></g></g>`,
		"fallback": "fmicon:shield-security-twotone",
	});
}

export default Component;
