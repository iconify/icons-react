import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jypvo646i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jypvo646i"/>`,
		"fallback": "kubai-line:moon",
	});
}

export default Component;
