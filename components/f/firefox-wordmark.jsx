import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i2j2t_b4t.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i2j2t_b4t"/>`,
		"fallback": "devicon-plain:firefox-wordmark",
	});
}

export default Component;
