import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/uexr1xbss.css';
import '../../css/t/tynygwbhs.css';
import '../../css/x/xs0ax1buj.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGMdS5EeEg" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="uexr1xbss"/></mask></defs><g mask="url(#SVGMdS5EeEg)"><path class="tynygwbhs"/></g><path class="xs0ax1buj"/></g>`,
		"fallback": "kubai-duotone:rows",
	});
}

export default Component;
