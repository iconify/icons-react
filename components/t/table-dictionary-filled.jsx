import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eetzwsb7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eetzwsb7i"/>`,
		"fallback": "lucide-extended:table-dictionary-filled",
	});
}

export default Component;
