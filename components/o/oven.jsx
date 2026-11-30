import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rjkqmhbwg.css';
import '../../css/v/vj3k5ibor.css';
import '../../css/q/qapoezb1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rjkqmhbwg"/><path class="vj3k5ibor"/><path class="qapoezb1g"/></g>`,
		"fallback": "kubai-line:oven",
	});
}

export default Component;
