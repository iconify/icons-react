import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ajfr_kblj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ajfr_kblj"/>`,
		"fallback": "qingicon:arrow-double-up",
	});
}

export default Component;
