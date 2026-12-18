import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/kfsk548kw.css';
import '../../css/b/b1gvgzbss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="kfsk548kw"/><path class="b1gvgzbss"/></g>`,
		"fallback": "biskit:cursor-2",
	});
}

export default Component;
