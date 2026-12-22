import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exiyjccmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="exiyjccmn"/>`,
		"fallback": "lucide-extended:user-question-mark-filled",
	});
}

export default Component;
