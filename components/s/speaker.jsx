import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/e44et5blo.css';
import '../../css/s/s2psbgb8w.css';
import '../../css/k/kqss-gjzt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="e44et5blo"/><path class="s2psbgb8w"/><path class="kqss-gjzt"/></g>`,
		"fallback": "matita:speaker",
	});
}

export default Component;
