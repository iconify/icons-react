import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/si2oh57xa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="si2oh57xa"/>`,
		"fallback": "fmicon:arrow-circle-up-bold",
	});
}

export default Component;
