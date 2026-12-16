import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zg89dybpb.css';
import '../../css/f/f0y0-8ruf.css';
import '../../css/x/xlpfrybyh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="zg89dybpb"/><path class="f0y0-8ruf"/><path class="xlpfrybyh"/></g>`,
		"fallback": "withicons-bauhaus:iron",
	});
}

export default Component;
