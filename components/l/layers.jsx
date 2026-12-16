import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sbmx2ucgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sbmx2ucgm"/>`,
		"fallback": "meteor-icons:layers",
	});
}

export default Component;
