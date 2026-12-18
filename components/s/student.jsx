import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xbq8yeb1n.css';
import '../../css/n/nupsc4bkw.css';
import '../../css/k/kpkwx6etz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xbq8yeb1n"/><circle class="nupsc4bkw"/><path class="kpkwx6etz"/><line x1="19" x2="19" y1="5.25" y2="8.75"/></g>`,
		"fallback": "nodo:student",
	});
}

export default Component;
