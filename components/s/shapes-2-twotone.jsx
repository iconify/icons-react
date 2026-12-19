import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tmh02kbpa.css';
import '../../css/y/yto2c4hcm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tmh02kbpa"/><path class="yto2c4hcm"/></g>`,
		"fallback": "fmicon:shapes-2-twotone",
	});
}

export default Component;
