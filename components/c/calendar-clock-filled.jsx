import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mscisxwkl.css';
import '../../css/d/dkd-hibxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="mscisxwkl"/><path class="dkd-hibxf"/>`,
		"fallback": "lucide-extended:calendar-clock-filled",
	});
}

export default Component;
