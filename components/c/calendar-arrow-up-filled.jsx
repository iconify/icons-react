import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z1j3od-mj.css';
import '../../css/v/vswu71b9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z1j3od-mj"/><path class="vswu71b9t"/>`,
		"fallback": "lucide-extended:calendar-arrow-up-filled",
	});
}

export default Component;
