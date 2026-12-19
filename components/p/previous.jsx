import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cx96xxbvv.css';
import '../../css/f/fmntz9yex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cx96xxbvv"/><path class="fmntz9yex"/></g>`,
		"fallback": "fmicon:previous",
	});
}

export default Component;
