import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r1a5gjm9v.css';
import '../../css/m/myq6p4b6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r1a5gjm9v"/><path class="myq6p4b6c"/>`,
		"fallback": "lucide-extended:tennis-ball-filled",
	});
}

export default Component;
