import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d-vxpj0df.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d-vxpj0df"/>`,
		"fallback": "matita:message-circle",
	});
}

export default Component;
