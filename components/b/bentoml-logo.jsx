import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/urvpb3sdv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="urvpb3sdv"/>`,
		"fallback": "kineticons:bentoml-logo",
	});
}

export default Component;
