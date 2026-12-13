import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/drvr1gyia.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="drvr1gyia"/>`,
		"fallback": "selfhst:jfrog-connect-light",
	});
}

export default Component;
