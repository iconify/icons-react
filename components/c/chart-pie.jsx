import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ymn255b-t.css';
import '../../css/c/c1xdusqar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ymn255b-t"/><path class="c1xdusqar"/></g>`,
		"fallback": "kubai-line:chart-pie",
	});
}

export default Component;
