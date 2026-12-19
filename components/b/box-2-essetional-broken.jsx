import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zf-9hyvlr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zf-9hyvlr"/>`,
		"fallback": "fmicon:box-2-essetional-broken",
	});
}

export default Component;
