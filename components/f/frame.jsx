import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/soo_6ub8w.css';
import '../../css/n/n2e1t4bmw.css';
import '../../css/k/k4ftasb6t.css';
import '../../css/a/a7xitmbfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="soo_6ub8w"/><path class="n2e1t4bmw"/><path class="k4ftasb6t"/><path class="a7xitmbfs"/></g>`,
		"fallback": "kineticons:frame",
	});
}

export default Component;
