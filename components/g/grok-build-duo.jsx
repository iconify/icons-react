import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l4pv0524g.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/euw_0nbng.css';
import '../../css/r/rdnm2xq2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l4pv0524g secondary"/><g class="dt0cm9dhy primary"><path class="euw_0nbng"/><path class="rdnm2xq2u"/></g>`,
		"fallback": "iconaut:grok-build-duo",
	});
}

export default Component;
