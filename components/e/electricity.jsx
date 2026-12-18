import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dznc_wluh.css';
import '../../css/m/msenvebwa.css';
import '../../css/j/jvzejtoax.css';
import '../../css/w/w1ad0nb_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dznc_wluh"/><path class="msenvebwa"/><path class="jvzejtoax"/><path class="w1ad0nb_r"/></g>`,
		"fallback": "biskit:electricity",
	});
}

export default Component;
