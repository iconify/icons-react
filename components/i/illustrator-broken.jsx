import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/c/ci6n3tj_z.css';
import '../../css/y/yzuwhcvve.css';
import '../../css/u/u0987s4hc.css';
import '../../css/r/rhpau6xnz.css';
import '../../css/c/cvj4qwjqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ci6n3tj_z"/><path class="yzuwhcvve"/><path class="u0987s4hc"/><path class="rhpau6xnz"/><path class="cvj4qwjqw"/></g>`,
		"fallback": "fmicon:illustrator-broken",
	});
}

export default Component;
