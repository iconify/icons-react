import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/rihno_u4i.css';
import '../../css/z/zz6dy3n6m.css';
import '../../css/s/s-qtfoaeq.css';
import '../../css/g/gl60j5anu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="rihno_u4i"/><path class="zz6dy3n6m"/><path class="s-qtfoaeq"/><path class="gl60j5anu"/></g>`,
		"fallback": "withicons-bauhaus:hand-sanitizer",
	});
}

export default Component;
