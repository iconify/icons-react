import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/msoo8pbsu.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="msoo8pbsu"/>`,
		"fallback": "selfhst:jfrog-artifactory-dark",
	});
}

export default Component;
