import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m9gs-ci8r.css';
import '../../css/n/npqe1bbxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m9gs-ci8r"/><path class="npqe1bbxa"/></g>`,
		"fallback": "fmicon:briefcase-bulk",
	});
}

export default Component;
