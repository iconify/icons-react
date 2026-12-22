import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/q8yme8c2w.css';
import '../../css/g/gcd5-qxvl.css';
import '../../css/t/tkto-6bxc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="q8yme8c2w"/><path class="gcd5-qxvl"/><path class="tkto-6bxc"/></g>`,
		"fallback": "matita:shapes",
	});
}

export default Component;
