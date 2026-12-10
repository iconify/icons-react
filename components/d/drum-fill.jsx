import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/ggbd8-uot.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ggbd8-uot"/>`,
		"fallback": "pullo:drum-fill",
	});
}

export default Component;
