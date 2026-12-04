import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p3pb25b4e.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p3pb25b4e"/>`,
		"fallback": "devicon:fivetran-wordmark",
	});
}

export default Component;
