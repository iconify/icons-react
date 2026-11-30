import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q8n---52w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q8n---52w"/>`,
		"fallback": "kineticons:open-containers-initiative-logo",
	});
}

export default Component;
