import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q--hylc4u.css';
import '../../css/a/a525xetrr.css';
import '../../css/d/d0fdbdb5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q--hylc4u"/><line x1="4.5" x2="9" y1="14" y2="14"/><path class="a525xetrr"/><path class="d0fdbdb5j"/></g>`,
		"fallback": "nodo:ab-test",
	});
}

export default Component;
