import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nyxid_5do.css';
import '../../css/y/ypy968biv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nyxid_5do"/><path class="ypy968biv"/>`,
		"fallback": "lucide-extended:cloud-download-filled",
	});
}

export default Component;
