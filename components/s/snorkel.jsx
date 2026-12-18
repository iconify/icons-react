import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pwqvn6b1i.css';
import '../../css/x/xhqnm1bvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pwqvn6b1i"/><path class="xhqnm1bvk"/><line x1="18" x2="20.5" y1="10.5" y2="10.5"/></g>`,
		"fallback": "nodo:snorkel",
	});
}

export default Component;
