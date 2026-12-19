import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vn1jwuv-i.css';
import '../../css/l/lsnc2o00j.css';
import '../../css/v/vt4qihbiq.css';
import '../../css/v/vk9jlq48f.css';
import '../../css/h/hc6vx5w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vn1jwuv-i"/><path class="lsnc2o00j"/><path class="vt4qihbiq"/><path class="vk9jlq48f"/><path class="hc6vx5w1j"/></g>`,
		"fallback": "fmicon:truck-tick-bold",
	});
}

export default Component;
