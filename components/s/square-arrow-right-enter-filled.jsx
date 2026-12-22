import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ksy67db9a.css';
import '../../css/r/rm5nr-iej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ksy67db9a"/><path class="rm5nr-iej"/>`,
		"fallback": "lucide-extended:square-arrow-right-enter-filled",
	});
}

export default Component;
