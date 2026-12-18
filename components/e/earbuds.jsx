import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/i/i6l1k9bux.css';
import '../../css/v/v1o7pvi8a.css';
import '../../css/q/qtrschbsc.css';
import '../../css/u/uk8uwjbvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="i6l1k9bux"/><path class="v1o7pvi8a"/><path class="qtrschbsc"/><path class="uk8uwjbvs"/></g>`,
		"fallback": "biskit:earbuds",
	});
}

export default Component;
