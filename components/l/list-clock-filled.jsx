import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cud023o3i.css';
import '../../css/h/h76-i1bxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="cud023o3i"/><path class="h76-i1bxp"/>`,
		"fallback": "lucide-extended:list-clock-filled",
	});
}

export default Component;
