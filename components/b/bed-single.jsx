import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/msz2l08rx.css';
import '../../css/p/pwqrb5btw.css';
import '../../css/o/o9rv5fbeb.css';
import '../../css/c/cg4ltzspv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="msz2l08rx"/><path class="pwqrb5btw"/><path class="o9rv5fbeb"/><path class="cg4ltzspv"/></g>`,
		"fallback": "kubai-line:bed-single",
	});
}

export default Component;
