import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/gd2lbqbab.css';
import '../../css/r/r8j90dboy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="gd2lbqbab"/><path class="r8j90dboy"/></g>`,
		"fallback": "biskit:pin",
	});
}

export default Component;
