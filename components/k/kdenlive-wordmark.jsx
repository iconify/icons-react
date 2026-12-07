import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wmon0tabv.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wmon0tabv"/>`,
		"fallback": "devicon-plain:kdenlive-wordmark",
	});
}

export default Component;
