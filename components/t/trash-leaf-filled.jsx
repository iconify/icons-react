import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uzioc8aoo.css';
import '../../css/n/nm3oxdpps.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="uzioc8aoo"/><path class="nm3oxdpps"/>`,
		"fallback": "lucide-extended:trash-leaf-filled",
	});
}

export default Component;
