import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/usi-n8bvl.css';
import '../../css/f/f2-ae5ogi.css';
import '../../css/t/t6r2o5b-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="usi-n8bvl"/><path class="f2-ae5ogi"/><path class="t6r2o5b-o"/></g>`,
		"fallback": "withicons-bauhaus:sim-card",
	});
}

export default Component;
