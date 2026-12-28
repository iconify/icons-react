import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u7m9516_j.css';
import '../../css/e/ey353v8ri.css';
import '../../css/l/lue-90bvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u7m9516_j"/><path class="ey353v8ri"/><path class="lue-90bvu"/></g>`,
		"fallback": "kubai-line:gallery-horizontal",
	});
}

export default Component;
