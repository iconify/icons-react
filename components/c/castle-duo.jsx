import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m5cgmnbed.css';
import '../../css/n/ni9216b9l.css';
import '../../css/b/bymrjbwvt.css';
import '../../css/z/z9692xixi.css';
import '../../css/g/g1mm9r-zl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m5cgmnbed"/><path class="ni9216b9l wm-a"/><path class="bymrjbwvt wm-a"/><path class="z9692xixi"/><path class="g1mm9r-zl wm-a"/></g>`,
		"fallback": "withicons:castle-duo",
	});
}

export default Component;
