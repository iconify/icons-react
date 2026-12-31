import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/apwdv_bao.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="apwdv_bao"/>`,
		"fallback": "devicon-plain:apachehive-wordmark",
	});
}

export default Component;
