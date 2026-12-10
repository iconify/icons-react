import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/woqywqnts.css';
import '../../css/h/hufqrebpe.css';
import '../../css/d/dfqtc1n2r.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="woqywqnts"/><path class="hufqrebpe"/><path class="dfqtc1n2r"/></g>`,
		"fallback": "flag:bf-4x3",
	});
}

export default Component;
