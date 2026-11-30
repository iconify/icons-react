import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tn4kzzq2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tn4kzzq2a"/>`,
		"fallback": "kineticons:jsdelivr-logo",
	});
}

export default Component;
