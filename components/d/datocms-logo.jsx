import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lmc6a4bbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lmc6a4bbv"/>`,
		"fallback": "kineticons:datocms-logo",
	});
}

export default Component;
