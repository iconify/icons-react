import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vaub4ub1l.css';
import '../../css/z/z3bsme1rr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vaub4ub1l"/><path class="z3bsme1rr"/>`,
		"fallback": "pikaicons:youtube-duo-solid",
	});
}

export default Component;
