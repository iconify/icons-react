import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j3m5l6qxm.css';
import '../../css/u/usev_bbhx.css';
import '../../css/f/fb5my_2gz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j3m5l6qxm"/><path class="usev_bbhx"/><path class="fb5my_2gz"/></g>`,
		"fallback": "vadivam:folder-open-dot",
	});
}

export default Component;
