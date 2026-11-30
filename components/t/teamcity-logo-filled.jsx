import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x9q5x5rnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x9q5x5rnr"/>`,
		"fallback": "kineticons:teamcity-logo-filled",
	});
}

export default Component;
