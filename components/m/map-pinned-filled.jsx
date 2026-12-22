import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n7i7fjbvi.css';
import '../../css/i/iztq0oz9j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n7i7fjbvi"/><path clip-rule="evenodd" class="iztq0oz9j"/>`,
		"fallback": "lucide-extended:map-pinned-filled",
	});
}

export default Component;
