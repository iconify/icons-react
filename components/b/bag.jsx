import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/b/bbqwezapg.css';
import '../../css/g/gt0phzxpq.css';
import '../../css/s/szcq0abbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="bbqwezapg"/><path class="gt0phzxpq"/><path class="szcq0abbq"/></g>`,
		"fallback": "biskit:bag",
	});
}

export default Component;
