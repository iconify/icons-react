import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mccmjzbfn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mccmjzbfn"/>`,
		"fallback": "kineticons:octopus-deploy-logo",
	});
}

export default Component;
