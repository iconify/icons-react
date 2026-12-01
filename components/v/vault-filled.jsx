import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pzhv2-15m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pzhv2-15m"/>`,
		"fallback": "tabler:vault-filled",
	});
}

export default Component;
