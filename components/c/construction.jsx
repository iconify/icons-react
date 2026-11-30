import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qd975-b9c.css';
import '../../css/b/bdsp42b6f.css';
import '../../css/y/yzsflqmfw.css';
import '../../css/c/cy9ot2blh.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGrSZBqe0v" clipPathUnits="userSpaceOnUse"><path class="qd975-b9c"/></clipPath></defs><path class="bdsp42b6f"/><g clip-path="url(#SVGrSZBqe0v)"><path class="yzsflqmfw"/></g><path class="cy9ot2blh"/></g>`,
		"fallback": "kubai-duotone:construction",
	});
}

export default Component;
