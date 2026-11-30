import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/q/qzjmknbra.css';
import '../../css/t/tynygwbhs.css';
import '../../css/t/tw1mdg0_z.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGWwaMwd0K" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="qzjmknbra"/></mask></defs><g mask="url(#SVGWwaMwd0K)"><path class="tynygwbhs"/></g><path class="tw1mdg0_z"/></g>`,
		"fallback": "kubai-duotone:split-view",
	});
}

export default Component;
