import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/i/i0yqq42aq.css';
import '../../css/g/g4vb9328x.css';
import '../../css/i/ii3p36bhz.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGmfOCwdZn" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="i0yqq42aq"/></mask></defs><path class="g4vb9328x"/><g mask="url(#SVGmfOCwdZn)"><path class="ii3p36bhz"/></g></g>`,
		"fallback": "kubai-duotone:sim-card",
	});
}

export default Component;
