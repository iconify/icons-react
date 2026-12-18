import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jwzt44d_l.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jwzt44d_l"/>`,
		"fallback": "selfhst:atlassian-statuspage-dark",
	});
}

export default Component;
