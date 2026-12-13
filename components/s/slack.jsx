import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m3pb5ng0a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m3pb5ng0a"/>`,
		"fallback": "meteor-icons:slack",
	});
}

export default Component;
