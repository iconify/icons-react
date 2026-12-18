import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7q9cg9gy.css';
import '../../css/r/rflnz1scq.css';
import '../../css/p/ph0zs8b3y.css';
import '../../css/n/ngyannbnw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="c7q9cg9gy"/><path class="rflnz1scq"/><circle class="ph0zs8b3y"/><path class="ngyannbnw"/></g>`,
		"fallback": "nodo:person-waiting",
	});
}

export default Component;
