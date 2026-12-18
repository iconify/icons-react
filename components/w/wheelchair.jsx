import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vc4zl91lj.css';
import '../../css/l/ljeug_blc.css';
import '../../css/a/aq_140b3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vc4zl91lj"/><path class="ljeug_blc"/><path class="aq_140b3q"/>`,
		"fallback": "pikaicons:wheelchair",
	});
}

export default Component;
