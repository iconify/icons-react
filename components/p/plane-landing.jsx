import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j895_kmoo.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/f/fbs0f7bef.css';
import '../../css/c/clgjdsezv.css';
import '../../css/c/c4_79g3qj.css';
import '../../css/s/sfovmsuyr.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGEJPSNcNx" clipPathUnits="userSpaceOnUse"><path class="j895_kmoo"/></clipPath><mask id="SVGTjFA6bhD" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="fbs0f7bef"/></mask></defs><g mask="url(#SVGTjFA6bhD)"><path class="clgjdsezv"/></g><g clip-path="url(#SVGEJPSNcNx)" mask="url(#SVGTjFA6bhD)"><path class="c4_79g3qj"/></g><path class="sfovmsuyr"/></g>`,
		"fallback": "kubai-duotone:plane-landing",
	});
}

export default Component;
