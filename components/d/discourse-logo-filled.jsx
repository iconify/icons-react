import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nmv8uw20x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nmv8uw20x"/>`,
		"fallback": "kineticons:discourse-logo-filled",
	});
}

export default Component;
