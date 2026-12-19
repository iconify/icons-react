import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rqrlkhmcz.css';
import '../../css/u/uair-mbwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rqrlkhmcz"/><path class="uair-mbwc"/></g>`,
		"fallback": "fmicon:ontology-ont-bulk",
	});
}

export default Component;
