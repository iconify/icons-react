import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/daaiju13r.css';
import '../../css/c/cmm6rz-bf.css';
import '../../css/l/lxjuf50jb.css';
import '../../css/y/yslmvtbrz.css';
import '../../css/o/ox5q-ubph.css';
import '../../css/y/yizkveeow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="daaiju13r"/><path class="cmm6rz-bf"/><path class="lxjuf50jb"/><path class="yslmvtbrz"/><path class="ox5q-ubph"/><path class="yizkveeow"/></g>`,
		"fallback": "kineticons:unlink",
	});
}

export default Component;
