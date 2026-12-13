import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gcx47ob9g.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gcx47ob9g"/>`,
		"fallback": "selfhst:jfrog-advanced-security",
	});
}

export default Component;
