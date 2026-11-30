import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/p/pr4ozbc7m.css';
import '../../css/x/x_0pf5_qo.css';
import '../../css/i/i0hal8b8m.css';
import '../../css/l/lke7n9blk.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGHj3kJb0L" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="pr4ozbc7m"/></mask><mask id="SVGUvfZXcqy" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="x_0pf5_qo"/></mask></defs><g mask="url(#SVGHj3kJb0L)"><path class="i0hal8b8m"/></g><g mask="url(#SVGUvfZXcqy)"><path class="lke7n9blk"/></g></g>`,
		"fallback": "kubai-duotone:map-pinned",
	});
}

export default Component;
