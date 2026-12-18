import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2o5m9bjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="d2o5m9bjx"/>`,
		"fallback": "pikaicons:video-call-solid",
	});
}

export default Component;
