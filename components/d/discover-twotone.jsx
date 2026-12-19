import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/auw-4hbir.css';
import '../../css/s/s6jyzmbgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="auw-4hbir"/><path class="s6jyzmbgv"/></g>`,
		"fallback": "fmicon:discover-twotone",
	});
}

export default Component;
