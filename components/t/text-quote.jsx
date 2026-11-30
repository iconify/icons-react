import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/u23ntgb2j.css';
import '../../css/a/aie1yv59o.css';
import '../../css/g/gyg3yccxa.css';
import '../../css/o/ob06s5tpi.css';
import '../../css/v/vqxw4vbla.css';
import '../../css/i/i85g5w8hg.css';
import '../../css/a/a1fin1bzh.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGXYuOjbLv" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="u23ntgb2j"/></mask><mask id="SVGVs4kSbQa" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="aie1yv59o"/></mask><mask id="SVGig6GzcZn" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="gyg3yccxa"/></mask></defs><g mask="url(#SVGig6GzcZn)"><g mask="url(#SVGVs4kSbQa)"><g mask="url(#SVGXYuOjbLv)"><path class="ob06s5tpi"/></g></g></g><g mask="url(#SVGig6GzcZn)"><g mask="url(#SVGVs4kSbQa)"><path class="vqxw4vbla"/></g></g><g mask="url(#SVGig6GzcZn)"><path class="i85g5w8hg"/></g><path class="a1fin1bzh"/></g>`,
		"fallback": "kubai-duotone:text-quote",
	});
}

export default Component;
