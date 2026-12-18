import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yeudj0btr.css';
import '../../css/q/q2ki-sbtd.css';
import '../../css/w/w_jk-049n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yeudj0btr"/><circle class="q2ki-sbtd"/><line x1="17.25" x2="17.25" y1="4.25" y2="14.75"/><circle class="w_jk-049n"/></g>`,
		"fallback": "nodo:interrobang",
	});
}

export default Component;
