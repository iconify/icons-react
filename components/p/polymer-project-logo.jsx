import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ahye46bqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ahye46bqf"/>`,
		"fallback": "kineticons:polymer-project-logo",
	});
}

export default Component;
