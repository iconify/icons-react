import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/rdny3ewct.css';
import '../../css/t/tynygwbhs.css';
import '../../css/d/d2sk-5b3i.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG37NB4cPg" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="rdny3ewct"/></mask></defs><g mask="url(#SVG37NB4cPg)"><path class="tynygwbhs"/></g><path class="d2sk-5b3i"/></g>`,
		"fallback": "kubai-duotone:panel-bottom",
	});
}

export default Component;
