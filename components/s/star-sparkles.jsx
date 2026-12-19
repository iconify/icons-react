import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ucuh3q87s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ucuh3q87s"/>`,
		"fallback": "qingicon:star-sparkles",
	});
}

export default Component;
