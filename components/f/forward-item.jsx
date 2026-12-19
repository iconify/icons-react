import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ly5-os_2r.css';
import '../../css/g/gp_6r3pkm.css';
import '../../css/c/c6y022u1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ly5-os_2r"/><path class="gp_6r3pkm"/><path class="c6y022u1m"/></g>`,
		"fallback": "fmicon:forward-item",
	});
}

export default Component;
