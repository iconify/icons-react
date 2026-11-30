import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/zhgfgis-q.css';
import '../../css/k/k66cqubyt.css';
import '../../css/x/xo20oobqn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGQjcxzbnu" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="zhgfgis-q"/></mask></defs><g mask="url(#SVGQjcxzbnu)"><path class="k66cqubyt"/></g><path class="xo20oobqn"/></g>`,
		"fallback": "kubai-duotone:cloud-download",
	});
}

export default Component;
