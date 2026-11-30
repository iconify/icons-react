import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t7hd8878l.css';
import '../../css/a/a0ocrlbvc.css';
import '../../css/z/zc_h-6bbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t7hd8878l"/><path class="a0ocrlbvc"/><path class="zc_h-6bbl"/>`,
		"fallback": "lucide-extended:mail-send-filled",
	});
}

export default Component;
