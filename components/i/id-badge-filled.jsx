import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p36-y2bei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p36-y2bei"/>`,
		"fallback": "tabler:id-badge-filled",
	});
}

export default Component;
