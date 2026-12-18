import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e8y5w0ajp.css';
import '../../css/e/e3btm9bug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e8y5w0ajp"/><path class="e3btm9bug"/>`,
		"fallback": "pikaicons:spotify-duo-stroke",
	});
}

export default Component;
