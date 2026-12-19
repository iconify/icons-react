import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/r9da3qbvt.css';
import '../../css/f/fm0fkh2co.css';
import '../../css/z/zlbio-b-h.css';
import '../../css/g/gqmipd94t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="r9da3qbvt"/><path class="fm0fkh2co"/><path class="zlbio-b-h"/><path class="gqmipd94t"/></g>`,
		"fallback": "fmicon:message-time-twotone",
	});
}

export default Component;
