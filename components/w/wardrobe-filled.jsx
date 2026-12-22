import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q96m5-bia.css';
import '../../css/s/syh4mcczy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q96m5-bia"/><path clip-rule="evenodd" class="syh4mcczy"/>`,
		"fallback": "lucide-extended:wardrobe-filled",
	});
}

export default Component;
