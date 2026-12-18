import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gqsl1dt8p.css';
import '../../css/t/ty436db9z.css';
import '../../css/n/nevnwm4_g.css';
import '../../css/a/aqor_uv-j.css';
import '../../css/f/fj3ib7b2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gqsl1dt8p"/><path class="ty436db9z"/><path class="nevnwm4_g"/><path class="aqor_uv-j"/><path class="fj3ib7b2r"/></g>`,
		"fallback": "biskit:wallet-add",
	});
}

export default Component;
