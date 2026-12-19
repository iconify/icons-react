import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pzrh21_lq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pzrh21_lq"/>`,
		"fallback": "qingicon:mail-forward",
	});
}

export default Component;
