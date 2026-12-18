import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bbrz538ty.css';
import '../../css/y/y2o74thfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bbrz538ty"/><path class="y2o74thfq"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:elevator-off",
	});
}

export default Component;
