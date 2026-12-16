import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z7qd-fbmu.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z7qd-fbmu"/>`,
		"fallback": "devicon-plain:openshift-wordmark",
	});
}

export default Component;
