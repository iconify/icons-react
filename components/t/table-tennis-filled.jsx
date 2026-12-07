import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sidg4ub5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="sidg4ub5b"/>`,
		"fallback": "lucide-extended:table-tennis-filled",
	});
}

export default Component;
