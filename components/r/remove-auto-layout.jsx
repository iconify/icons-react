import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pmnux9b6p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pmnux9b6p"/>`,
		"fallback": "qingicon:remove-auto-layout",
	});
}

export default Component;
