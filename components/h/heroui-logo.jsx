import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dxnj8-bau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dxnj8-bau"/>`,
		"fallback": "kineticons:heroui-logo",
	});
}

export default Component;
