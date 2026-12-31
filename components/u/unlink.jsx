import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/zbig1bb3b.css';
import '../../css/k/kt_ptrdfh.css';
import '../../css/h/h71wgl9sr.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG4kgERc5h" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="zbig1bb3b"/></mask></defs><g mask="url(#SVG4kgERc5h)"><path class="kt_ptrdfh"/></g><path class="h71wgl9sr"/></g>`,
		"fallback": "kubai-duotone:unlink",
	});
}

export default Component;
