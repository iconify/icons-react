import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/t/t-d8e1hzf.css';
import '../../css/o/ocnrdk1pn.css';
import '../../css/a/a52rwbbum.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGftTqleOP" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="t-d8e1hzf"/></mask></defs><g mask="url(#SVGftTqleOP)"><path class="ocnrdk1pn"/></g><path class="a52rwbbum"/></g>`,
		"fallback": "kubai-duotone:flag-triangle",
	});
}

export default Component;
