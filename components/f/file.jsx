import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/moyrq97ww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="moyrq97ww"/>`,
		"fallback": "kubai-line:file",
	});
}

export default Component;
