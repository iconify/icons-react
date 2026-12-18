import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/e/ebblcgitx.css';
import '../../css/r/rdt1pklpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ebblcgitx"/><path class="rdt1pklpe"/></g>`,
		"fallback": "biskit:simcard-double",
	});
}

export default Component;
