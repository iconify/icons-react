import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mhu7z1ban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mhu7z1ban"/>`,
		"fallback": "iconaut:clock-fast-solid",
	});
}

export default Component;
