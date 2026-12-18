import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gg4z7vbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gg4z7vbgq"/>`,
		"fallback": "nodo:video-edit",
	});
}

export default Component;
