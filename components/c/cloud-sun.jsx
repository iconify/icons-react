import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/xc3s_rj8i.css';
import '../../css/k/koqmv4f6i.css';
import '../../css/f/f4_du--wh.css';
import '../../css/o/o3k7mb6-o.css';
import '../../css/b/bz1tc-bgl.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGGOsz7blK" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xc3s_rj8i"/></mask><mask id="SVGxDSEicLZ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="koqmv4f6i"/></mask></defs><g mask="url(#SVGxDSEicLZ)"><g mask="url(#SVGGOsz7blK)"><path class="f4_du--wh"/></g></g><g mask="url(#SVGxDSEicLZ)"><g mask="url(#SVGGOsz7blK)"><path class="o3k7mb6-o"/></g></g><path class="bz1tc-bgl"/></g>`,
		"fallback": "kubai-duotone:cloud-sun",
	});
}

export default Component;
