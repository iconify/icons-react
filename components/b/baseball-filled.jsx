import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ol1y12b5p.css';
import '../../css/z/zub_qmb8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ol1y12b5p"/><path class="zub_qmb8m"/>`,
		"fallback": "lucide-extended:baseball-filled",
	});
}

export default Component;
