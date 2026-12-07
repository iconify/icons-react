import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sdxq9wb0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sdxq9wb0l"/>`,
		"fallback": "simple-icons:googleearthengine",
	});
}

export default Component;
