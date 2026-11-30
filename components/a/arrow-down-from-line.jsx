import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iji23_t1u.css';
import '../../css/b/bvey5978p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="iji23_t1u"/><path class="bvey5978p"/></g>`,
		"fallback": "kubai-line:arrow-down-from-line",
	});
}

export default Component;
