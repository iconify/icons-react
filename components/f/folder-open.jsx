import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/o/ooa-20bmg.css';
import '../../css/p/pk9afhbva.css';
import '../../css/m/m9kg8c2cu.css';
import '../../css/d/d9bjr0bqs.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGMuDWqe5u" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ooa-20bmg"/></mask><mask id="SVGUa0dPvPt" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="pk9afhbva"/></mask></defs><g mask="url(#SVGUa0dPvPt)"><g mask="url(#SVGMuDWqe5u)"><path class="m9kg8c2cu"/></g></g><path class="d9bjr0bqs"/></g>`,
		"fallback": "kubai-duotone:folder-open",
	});
}

export default Component;
