import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i2x13e2kj.css';
import '../../css/s/scoq7ce1v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i2x13e2kj"/><path class="scoq7ce1v"/>`,
		"fallback": "pikaicons:clock-duo-stroke",
	});
}

export default Component;
