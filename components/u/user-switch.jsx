import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/e/e1-zr6bnf.css';
import '../../css/x/xh8wdac7u.css';
import '../../css/i/ijzdswdkl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="e1-zr6bnf"/><line x1="15.5" x2="21" y1="7" y2="7"/><path class="xh8wdac7u"/><line x1="21" x2="15.5" y1="14" y2="14"/><path class="ijzdswdkl"/></g>`,
		"fallback": "nodo:user-switch",
	});
}

export default Component;
