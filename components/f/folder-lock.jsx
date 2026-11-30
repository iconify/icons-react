import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/m/mr7lm2byx.css';
import '../../css/n/ni34s9b2e.css';
import '../../css/m/mrt7nablh.css';
import '../../css/i/i4rz5sy7r.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGI2kCcdUP" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="mr7lm2byx"/></mask></defs><path class="ni34s9b2e"/><path class="mrt7nablh"/><g mask="url(#SVGI2kCcdUP)"><path class="i4rz5sy7r"/></g></g>`,
		"fallback": "kubai-duotone:folder-lock",
	});
}

export default Component;
