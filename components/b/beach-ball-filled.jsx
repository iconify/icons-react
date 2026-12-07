import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cj2s3ubwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="cj2s3ubwk"/>`,
		"fallback": "lucide-extended:beach-ball-filled",
	});
}

export default Component;
