import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/na3_0kbyi.css';
import '../../css/v/viubcwhal.css';
import '../../css/u/urcq6ybwe.css';
import '../../css/p/pzv7wcsrz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="na3_0kbyi"/><rect class="viubcwhal"/><circle class="urcq6ybwe"/><path class="pzv7wcsrz"/></g>`,
		"fallback": "nodo:lanyard",
	});
}

export default Component;
