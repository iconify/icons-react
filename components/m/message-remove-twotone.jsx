import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/r9da3qbvt.css';
import '../../css/z/z3393ccni.css';
import '../../css/l/lms85db7u.css';
import '../../css/h/h97al69-f.css';
import '../../css/g/gqmipd94t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="r9da3qbvt"/><path class="z3393ccni"/><path class="lms85db7u"/><path class="h97al69-f"/><path class="gqmipd94t"/></g>`,
		"fallback": "fmicon:message-remove-twotone",
	});
}

export default Component;
