import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/seyb144qk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="seyb144qk"/>`,
		"fallback": "qingicon:diamond-cross-line-right",
	});
}

export default Component;
