import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fmxc6wbfc.css';
import '../../css/j/jru2u_b2g.css';
import '../../css/b/bxl0r0b3f.css';
import '../../css/y/ydinxmf-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fmxc6wbfc"/><path class="jru2u_b2g"/><path class="bxl0r0b3f"/><path class="ydinxmf-y"/></g>`,
		"fallback": "kineticons:letter-e-duotone",
	});
}

export default Component;
