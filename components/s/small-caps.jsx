import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fqh981f4q.css';
import '../../css/w/wvcrffbdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fqh981f4q"/><line x1="4.5" x2="10.5" y1="15" y2="15"/><path class="wvcrffbdo"/><line x1="16" x2="20" y1="17" y2="17"/></g>`,
		"fallback": "nodo:small-caps",
	});
}

export default Component;
