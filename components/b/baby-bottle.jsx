import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/zf24xzbvm.css';
import '../../css/p/p_vyawkob.css';
import '../../css/o/o6hh2vq3q.css';
import '../../css/k/k1e_3ebhf.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGrBklUZUj" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="zf24xzbvm"/></mask></defs><g mask="url(#SVGrBklUZUj)"><path class="p_vyawkob"/></g><path class="o6hh2vq3q"/><path class="k1e_3ebhf"/></g>`,
		"fallback": "kubai-duotone:baby-bottle",
	});
}

export default Component;
