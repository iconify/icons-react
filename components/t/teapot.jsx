import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e53it4b3r.css';
import '../../css/w/w27vfnehc.css';
import '../../css/h/hbju-09bw.css';
import '../../css/z/zpa94qd0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e53it4b3r"/><path class="w27vfnehc"/><path class="hbju-09bw"/><path class="zpa94qd0y"/></g>`,
		"fallback": "kubai-line:teapot",
	});
}

export default Component;
