import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p4x0fxg-e.css';
import '../../css/v/v4m1sab5m.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p4x0fxg-e"/><path class="v4m1sab5m"/>`,
		"fallback": "devicon:unison-wordmark",
	});
}

export default Component;
