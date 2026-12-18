import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ungknccnk.css';
import '../../css/j/jkukymb4j.css';
import '../../css/j/jkc1l-bvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ungknccnk"/><path class="jkukymb4j"/><path class="jkc1l-bvd"/></g>`,
		"fallback": "kubai-line:spline-pointer",
	});
}

export default Component;
