import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vhr9egw9x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary vhr9egw9x"/>`,
		"fallback": "iconaut:mistral-duotone",
	});
}

export default Component;
