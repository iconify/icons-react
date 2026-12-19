import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9sc_joxu.css';
import '../../css/q/qnfookbrz.css';
import '../../css/y/ykihyvq3f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y9sc_joxu"/><rect class="qnfookbrz"/><path class="ykihyvq3f"/></g>`,
		"fallback": "siunta:compartment-m",
	});
}

export default Component;
