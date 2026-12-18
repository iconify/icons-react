import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/a/a69b0yjaw.css';
import '../../css/r/rauew4b5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="a69b0yjaw"/><path class="rauew4b5i"/></g>`,
		"fallback": "biskit:user",
	});
}

export default Component;
