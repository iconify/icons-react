import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/n/n6e2ryb8p.css';
import '../../css/n/n0lr92b9c.css';
import '../../css/k/k6ph07b8v.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGrSJiQbDO" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="n6e2ryb8p"/></mask></defs><g mask="url(#SVGrSJiQbDO)" transform="translate(-.664 -.664)scale(1.083)"><path class="n0lr92b9c"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="k6ph07b8v"/></g>`,
		"fallback": "kubai-duotone:log-in",
	});
}

export default Component;
