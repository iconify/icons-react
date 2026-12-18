import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/f/ftnn9wfoh.css';
import '../../css/j/ji5acqbnr.css';
import '../../css/e/edxnb2met.css';
import '../../css/u/ua10nn2pp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="ftnn9wfoh"/><path class="ji5acqbnr"/></g><path class="edxnb2met"/><path class="ua10nn2pp"/>`,
		"fallback": "pikaicons:grid-dashboard-circle-duo-solid",
	});
}

export default Component;
