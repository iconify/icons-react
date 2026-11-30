import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jru2u_b2g.css';
import '../../css/y/y5_kacbcx.css';
import '../../css/y/ydinxmf-y.css';
import '../../css/g/gwg89pbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jru2u_b2g"/><path class="y5_kacbcx"/><path class="ydinxmf-y"/><path class="gwg89pbgq"/></g>`,
		"fallback": "kineticons:letter-f-duotone",
	});
}

export default Component;
