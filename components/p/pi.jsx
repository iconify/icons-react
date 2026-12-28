import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sju4clbnm.css';
import '../../css/k/kh_2xfbhv.css';
import '../../css/a/aaw1qe8qk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sju4clbnm"/><path class="kh_2xfbhv"/><path class="aaw1qe8qk"/></g>`,
		"fallback": "kubai-line:pi",
	});
}

export default Component;
