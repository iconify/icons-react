import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pu49ctp1q.css';
import '../../css/a/ad49o9fav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pu49ctp1q"/><path class="ad49o9fav"/></g>`,
		"fallback": "vadivam:graph-path",
	});
}

export default Component;
