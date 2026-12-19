import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t6-fhobti.css';
import '../../css/m/m54536--r.css';
import '../../css/x/xg24xabfb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t6-fhobti"/><path class="m54536--r"/><path class="xg24xabfb"/></g>`,
		"fallback": "fmicon:layer-twotone",
	});
}

export default Component;
