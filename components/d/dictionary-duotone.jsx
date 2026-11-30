import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jdpw0vb4z.css';
import '../../css/z/zmj_j483f.css';
import '../../css/h/hqvbltfks.css';
import '../../css/m/m9opmib1b.css';
import '../../css/u/u1o6810ur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jdpw0vb4z"/><path class="zmj_j483f"/><path class="hqvbltfks"/><path class="m9opmib1b"/><path class="u1o6810ur"/></g>`,
		"fallback": "kineticons:dictionary-duotone",
	});
}

export default Component;
