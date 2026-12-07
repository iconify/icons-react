import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ln8xtqb9a.css';
import '../../css/e/eyg7d7b1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ln8xtqb9a"/><path class="eyg7d7b1m"/>`,
		"fallback": "lucide-extended:bug-x-filled",
	});
}

export default Component;
