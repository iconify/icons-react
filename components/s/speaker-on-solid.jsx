import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/opkiv2bbw.css';
import '../../css/r/r_t2okfoh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="opkiv2bbw"/><path clip-rule="evenodd" class="r_t2okfoh"/>`,
		"fallback": "pikaicons:speaker-on-solid",
	});
}

export default Component;
