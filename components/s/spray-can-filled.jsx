import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n5i5n8bfa.css';
import '../../css/i/i3plw6b9j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="n5i5n8bfa"/><path class="i3plw6b9j"/>`,
		"fallback": "lucide-extended:spray-can-filled",
	});
}

export default Component;
