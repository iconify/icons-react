import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pm73iyntv.css';
import '../../css/c/c0_hr894q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pm73iyntv"/><path class="c0_hr894q"/>`,
		"fallback": "lucide-extended:person-cycling-filled",
	});
}

export default Component;
