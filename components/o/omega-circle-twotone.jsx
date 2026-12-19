import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/f/fqvql9bmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ey-iqibqg"/><path class="fqvql9bmc"/></g>`,
		"fallback": "fmicon:omega-circle-twotone",
	});
}

export default Component;
