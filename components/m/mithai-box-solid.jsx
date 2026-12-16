import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/q/q-ais_bmw.css';
import '../../css/b/batj-9bgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="q-ais_bmw wm-k"/><path class="batj-9bgg wm-a"/></g>`,
		"fallback": "withicons:mithai-box-solid",
	});
}

export default Component;
