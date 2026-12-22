import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xvqz3mbzl.css';
import '../../css/f/fsy3xcpld.css';
import '../../css/j/j81f0nbeb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="xvqz3mbzl"/><path class="fsy3xcpld"/><path class="j81f0nbeb"/></g>`,
		"fallback": "matita:circle-arrow-up",
	});
}

export default Component;
