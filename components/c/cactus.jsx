import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dh-05sbow.css';
import '../../css/t/t-54cxjac.css';
import '../../css/h/hnyr9gb-y.css';
import '../../css/d/dlcsohb0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dh-05sbow"/><path class="t-54cxjac"/><path class="hnyr9gb-y"/><path class="dlcsohb0q"/></g>`,
		"fallback": "biskit:cactus",
	});
}

export default Component;
