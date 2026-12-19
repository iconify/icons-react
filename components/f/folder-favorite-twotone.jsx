import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hmgqalmbb.css';
import '../../css/k/kaafy9bqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="hmgqalmbb"/><path class="kaafy9bqv"/></g>`,
		"fallback": "fmicon:folder-favorite-twotone",
	});
}

export default Component;
