import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rquyktb5o.css';
import '../../css/q/qe61bp5wb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rquyktb5o"/><path class="qe61bp5wb"/>`,
		"fallback": "lucide-extended:columns-2-plus-left-filled",
	});
}

export default Component;
