import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r2u1bfbdm.css';
import '../../css/a/avzylcczz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r2u1bfbdm"/><path class="avzylcczz"/>`,
		"fallback": "lucide-extended:bug-stop-filled",
	});
}

export default Component;
