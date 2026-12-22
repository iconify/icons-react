import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ait3ijxow.css';
import '../../css/e/exothjbwp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ait3ijxow"/><path class="exothjbwp"/>`,
		"fallback": "lucide-extended:monitor-smartphone-filled",
	});
}

export default Component;
