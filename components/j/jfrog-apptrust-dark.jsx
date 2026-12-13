import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/emq7qvbyq.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="emq7qvbyq"/>`,
		"fallback": "selfhst:jfrog-apptrust-dark",
	});
}

export default Component;
