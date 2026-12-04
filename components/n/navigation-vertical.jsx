import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cgjp6abtz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cgjp6abtz"/>`,
		"fallback": "lucide:navigation-vertical",
	});
}

export default Component;
