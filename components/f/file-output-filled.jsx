import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wqvt-8b-n.css';
import '../../css/p/p4y7o9-wg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wqvt-8b-n"/><path class="p4y7o9-wg"/>`,
		"fallback": "lucide-extended:file-output-filled",
	});
}

export default Component;
