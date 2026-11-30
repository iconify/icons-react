import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dwfn6kdrh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dwfn6kdrh"/>`,
		"fallback": "kineticons:andela-logo",
	});
}

export default Component;
