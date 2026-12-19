import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/et2fniema.css';
import '../../css/h/hbbp9uqlz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="et2fniema"/><path class="hbbp9uqlz"/></g>`,
		"fallback": "fmicon:lovely-twotone",
	});
}

export default Component;
