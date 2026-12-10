import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nnkom2bzk.css';
import '../../css/h/h985q4e5s.css';
import '../../css/y/y-2hqob5d.css';
import '../../css/g/g5ydc0bii.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nnkom2bzk"/><path class="h985q4e5s"/><path class="y-2hqob5d"/><path class="g5ydc0bii"/>`,
		"fallback": "selfhst:trivy-dark",
	});
}

export default Component;
