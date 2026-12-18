import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/ga9kyrkdw.css';
import '../../css/w/w1pydxqyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ga9kyrkdw"/><path class="w1pydxqyj"/></g>`,
		"fallback": "lucide:egg-crack",
	});
}

export default Component;
