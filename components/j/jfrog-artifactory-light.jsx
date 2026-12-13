import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vc18babii.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vc18babii"/>`,
		"fallback": "selfhst:jfrog-artifactory-light",
	});
}

export default Component;
