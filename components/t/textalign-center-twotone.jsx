import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kaneucc_s.css';
import '../../css/k/kd6fwzeep.css';
import '../../css/x/xcja4qb9i.css';
import '../../css/z/z5r515bkv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kaneucc_s"/><path class="kd6fwzeep"/><path class="xcja4qb9i"/><path class="z5r515bkv"/></g>`,
		"fallback": "fmicon:textalign-center-twotone",
	});
}

export default Component;
