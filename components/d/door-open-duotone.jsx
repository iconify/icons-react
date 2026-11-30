import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d3_-5tbno.css';
import '../../css/m/m4cn4t9np.css';
import '../../css/k/k8pwn6lid.css';
import '../../css/x/xufc0h9uf.css';
import '../../css/q/qccyb1bcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d3_-5tbno"/><path class="m4cn4t9np"/><path class="k8pwn6lid"/><path class="xufc0h9uf"/><path class="d3_-5tbno"/><path class="qccyb1bcd"/></g>`,
		"fallback": "kineticons:door-open-duotone",
	});
}

export default Component;
