import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/zaeds6hcm.css';
import '../../css/f/fbx858ndq.css';
import '../../css/k/kdbpgtbth.css';
import '../../css/z/zhp44ob5s.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGiK6Ek3aq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="zaeds6hcm"/></mask><mask id="SVG9C5HleMo" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="fbx858ndq"/></mask></defs><g mask="url(#SVG9C5HleMo)"><g mask="url(#SVGiK6Ek3aq)"><path class="kdbpgtbth"/></g></g><path class="zhp44ob5s"/></g>`,
		"fallback": "kubai-duotone:shopping-bag",
	});
}

export default Component;
