import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/a/aubzk2bmw.css';
import '../../css/y/yzm7qgzfr.css';
import '../../css/d/dipg53bkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="aubzk2bmw"/><path class="yzm7qgzfr"/><path class="dipg53bkf"/></g>`,
		"fallback": "biskit:volume-high",
	});
}

export default Component;
