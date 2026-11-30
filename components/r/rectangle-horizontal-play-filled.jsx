import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uri4frb7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="uri4frb7t"/>`,
		"fallback": "lucide-extended:rectangle-horizontal-play-filled",
	});
}

export default Component;
