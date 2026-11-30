import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xfpkz2bke.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="xfpkz2bke"/>`,
		"fallback": "lucide-extended:square-text-align-middle-left-filled",
	});
}

export default Component;
