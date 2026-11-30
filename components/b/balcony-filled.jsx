import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vf7_o8btk.css';
import '../../css/f/fqwic9wue.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="vf7_o8btk"/><path class="fqwic9wue"/>`,
		"fallback": "lucide-extended:balcony-filled",
	});
}

export default Component;
