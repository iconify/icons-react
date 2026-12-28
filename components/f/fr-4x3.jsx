import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v0_lhxy3o.css';
import '../../css/y/yffit0brs.css';
import '../../css/b/b1-ybdbrq.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v0_lhxy3o"/><path class="yffit0brs"/><path class="b1-ybdbrq"/>`,
		"fallback": "flag:fr-4x3",
	});
}

export default Component;
