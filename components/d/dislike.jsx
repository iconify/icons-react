import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/r75ljsbad.css';
import '../../css/v/vjo6qxzvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="r75ljsbad"/><path class="vjo6qxzvf"/></g>`,
		"fallback": "fmicon:dislike",
	});
}

export default Component;
