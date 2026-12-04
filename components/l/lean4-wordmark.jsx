import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p3ab3ebri.css';
import '../../css/p/p93tbx-xu.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p3ab3ebri"/><path class="p93tbx-xu"/>`,
		"fallback": "devicon:lean4-wordmark",
	});
}

export default Component;
