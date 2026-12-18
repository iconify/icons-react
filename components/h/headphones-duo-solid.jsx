import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fetjonh-p.css';
import '../../css/c/cxhpglb_b.css';
import '../../css/l/l7jqx6b_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fetjonh-p"/><path class="cxhpglb_b"/><path class="l7jqx6b_e"/>`,
		"fallback": "pikaicons:headphones-duo-solid",
	});
}

export default Component;
