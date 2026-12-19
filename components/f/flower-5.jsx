import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q-d41mbfa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q-d41mbfa"/>`,
		"fallback": "qingicon:flower-5",
	});
}

export default Component;
