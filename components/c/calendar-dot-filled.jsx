import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/ba4ks1gjb.css';
import '../../css/v/vfr7rxafb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ba4ks1gjb"/><path class="vfr7rxafb"/>`,
		"fallback": "lucide-extended:calendar-dot-filled",
	});
}

export default Component;
