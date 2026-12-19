import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae98kabna.css';
import '../../css/g/g8nz4y68c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ae98kabna"/><path class="g8nz4y68c"/></g>`,
		"fallback": "fmicon:safe-home-twotone",
	});
}

export default Component;
