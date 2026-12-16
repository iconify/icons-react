import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/sv2-ifb9o.css';
import '../../css/n/nckys65py.css';
import '../../css/k/k2mz0jbnp.css';
import '../../css/g/gpb198cqq.css';
import '../../css/y/yc4oovbec.css';
import '../../css/c/c22ayobjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="sv2-ifb9o wm-shadow"/><path class="nckys65py"/><path class="k2mz0jbnp"/><path class="gpb198cqq"/><path class="yc4oovbec"/><path class="c22ayobjl"/></g>`,
		"fallback": "withicons-retro:postcard",
	});
}

export default Component;
