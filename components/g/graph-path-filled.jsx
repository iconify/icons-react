import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fux8mk2lv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fux8mk2lv"/>`,
		"fallback": "lucide-extended:graph-path-filled",
	});
}

export default Component;
