import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t7tboqd6s.css';
import '../../css/i/iolewmbeh.css';
import '../../css/h/h-pjtyvhw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t7tboqd6s"/><path class="iolewmbeh"/><path class="h-pjtyvhw"/></g>`,
		"fallback": "fmicon:key-twotone",
	});
}

export default Component;
