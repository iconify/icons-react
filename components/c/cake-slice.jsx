import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e4g-xabfu.css';
import '../../css/d/dydi0p8fh.css';
import '../../css/t/tq-9i_bcl.css';
import '../../css/a/abozjpb7b.css';
import '../../css/q/ql6akpb9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="e4g-xabfu wm-shadow"/><path class="dydi0p8fh wm-shadow"/><path class="tq-9i_bcl"/><path class="abozjpb7b"/><path class="ql6akpb9f"/></g>`,
		"fallback": "withicons-brutal:cake-slice",
	});
}

export default Component;
