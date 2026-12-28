import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k69y_xvrz.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k69y_xvrz"/>`,
		"fallback": "devicon-plain:wails-wordmark",
	});
}

export default Component;
