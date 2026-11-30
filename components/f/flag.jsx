import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/xmjjknf9x.css';
import '../../css/o/ocnrdk1pn.css';
import '../../css/s/sroas5b0v.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGzW82AjRT" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xmjjknf9x"/></mask></defs><g mask="url(#SVGzW82AjRT)"><path class="ocnrdk1pn"/></g><path class="sroas5b0v"/></g>`,
		"fallback": "kubai-duotone:flag",
	});
}

export default Component;
