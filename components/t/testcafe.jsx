import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rp7hhubqq.css';
import '../../css/r/rcdbsx65i.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rp7hhubqq"/><path class="rcdbsx65i"/>`,
		"fallback": "devicon:testcafe",
	});
}

export default Component;
