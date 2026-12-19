import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bubim9b_e.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bubim9b_e"/>`,
		"fallback": "devicon:thanos-wordmark",
	});
}

export default Component;
