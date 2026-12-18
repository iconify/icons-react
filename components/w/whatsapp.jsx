import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b64p4ebgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b64p4ebgd"/>`,
		"fallback": "pikaicons:whatsapp",
	});
}

export default Component;
