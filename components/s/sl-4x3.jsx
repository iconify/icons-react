import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/k8o97acme.css';
import '../../css/s/s5220ct4r.css';
import '../../css/d/d-g10wbai.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="k8o97acme"/><path class="s5220ct4r"/><path class="d-g10wbai"/></g>`,
		"fallback": "flag:sl-4x3",
	});
}

export default Component;
