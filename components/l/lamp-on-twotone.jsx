import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zpqjvyjjs.css';
import '../../css/o/ohz1ypbli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zpqjvyjjs"/><path class="ohz1ypbli"/></g>`,
		"fallback": "fmicon:lamp-on-twotone",
	});
}

export default Component;
