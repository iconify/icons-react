import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gvx7v2ynd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gvx7v2ynd"/>`,
		"fallback": "kineticons:knative-logo-filled",
	});
}

export default Component;
