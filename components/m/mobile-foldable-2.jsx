import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/e/exv00v69t.css';
import '../../css/e/e0qj0ms2j.css';
import '../../css/a/a6kpz0bsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="exv00v69t"/><path class="e0qj0ms2j"/><path class="a6kpz0bsz"/></g>`,
		"fallback": "biskit:mobile-foldable-2",
	});
}

export default Component;
