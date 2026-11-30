import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bwh_hub6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="bwh_hub6t"/>`,
		"fallback": "lucide-extended:screwdriver-filled",
	});
}

export default Component;
