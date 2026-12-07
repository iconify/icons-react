import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uyn8g40xg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="uyn8g40xg"/>`,
		"fallback": "lucide-extended:house-plus-center-filled",
	});
}

export default Component;
