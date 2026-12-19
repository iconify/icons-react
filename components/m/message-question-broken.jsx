import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k-4hc0bww.css';
import '../../css/i/ii8-3abvi.css';
import '../../css/u/ujkabkbln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k-4hc0bww"/><path class="ii8-3abvi"/><path class="ujkabkbln"/></g>`,
		"fallback": "fmicon:message-question-broken",
	});
}

export default Component;
