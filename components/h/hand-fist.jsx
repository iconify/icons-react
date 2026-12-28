import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vamq3s_4q.css';
import '../../css/q/q5fp7ub-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vamq3s_4q"/><path class="q5fp7ub-u"/></g>`,
		"fallback": "vadivam:hand-fist",
	});
}

export default Component;
