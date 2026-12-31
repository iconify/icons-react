import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rwjt_hb4l.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rwjt_hb4l"/>`,
		"fallback": "devicon-plain:apachehive",
	});
}

export default Component;
