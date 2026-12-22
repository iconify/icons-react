import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nup1b29er.css';
import '../../css/i/i2ikovb1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nup1b29er"/><path clip-rule="evenodd" class="i2ikovb1i"/>`,
		"fallback": "lucide-extended:card-sim-filled",
	});
}

export default Component;
