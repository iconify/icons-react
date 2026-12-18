import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/m/mu0kftsdd.css';
import '../../css/n/nbp8albun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="mu0kftsdd"/><path class="nbp8albun"/></g>`,
		"fallback": "biskit:cursor-square",
	});
}

export default Component;
