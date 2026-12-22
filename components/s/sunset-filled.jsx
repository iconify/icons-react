import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ewu515lpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ewu515lpx"/>`,
		"fallback": "lucide-extended:sunset-filled",
	});
}

export default Component;
