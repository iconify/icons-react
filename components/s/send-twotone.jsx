import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y7mc6fb9i.css';
import '../../css/p/pz3qjqy_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y7mc6fb9i"/><path class="pz3qjqy_z"/></g>`,
		"fallback": "fmicon:send-twotone",
	});
}

export default Component;
