import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qb2xapbrq.css';
import '../../css/m/ms9gh3b_r.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qb2xapbrq"/><path class="ms9gh3b_r"/>`,
		"fallback": "selfhst:oh-my-cpa-dark",
	});
}

export default Component;
