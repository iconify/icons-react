import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gm8y2vbvi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gm8y2vbvi"/>`,
		"fallback": "qingicon:stack-arrow-up",
	});
}

export default Component;
