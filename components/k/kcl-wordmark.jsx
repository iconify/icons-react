import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hjhp13j-u.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hjhp13j-u"/>`,
		"fallback": "devicon-plain:kcl-wordmark",
	});
}

export default Component;
