import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e2-ruo6ti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e2-ruo6ti"/>`,
		"fallback": "qingicon:multimodal-2",
	});
}

export default Component;
