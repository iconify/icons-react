import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/g18inpblj.css';
import '../../css/i/iuqe5z9it.css';
import '../../css/z/zcol67bkk.css';
import '../../css/z/z9y9lab9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="g18inpblj"/><path class="iuqe5z9it wm-k"/><path class="wm-k zcol67bkk"/><path class="wm-a z9y9lab9n"/></g>`,
		"fallback": "withicons:rugby-sketch",
	});
}

export default Component;
