import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/se50m2bqi.css';
import '../../css/b/b3gkygkqf.css';
import '../../css/t/t38mfe5wo.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGPkHNNdlr" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="se50m2bqi"/></mask></defs><g mask="url(#SVGPkHNNdlr)"><path class="b3gkygkqf"/></g><path class="t38mfe5wo"/></g>`,
		"fallback": "kubai-duotone:nail-polish",
	});
}

export default Component;
