import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/biv27v2fz.css';
import '../../css/e/eyu9xqm5b.css';
import '../../css/c/ciy70nbru.css';
import '../../css/v/v1k7e4qeq.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGZHo33dMB" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="biv27v2fz"/></mask><mask id="SVGa1tjSiTB" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="eyu9xqm5b"/></mask></defs><g mask="url(#SVGa1tjSiTB)"><g mask="url(#SVGZHo33dMB)"><path class="ciy70nbru"/></g></g><path class="v1k7e4qeq"/></g>`,
		"fallback": "kubai-duotone:copy",
	});
}

export default Component;
