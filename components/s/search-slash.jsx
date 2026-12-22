import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/ch3g20bbn.css';
import '../../css/u/u7hiicc5d.css';
import '../../css/q/qzmh4pbso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ch3g20bbn"/><path class="u7hiicc5d"/><path class="qzmh4pbso"/></g>`,
		"fallback": "matita:search-slash",
	});
}

export default Component;
