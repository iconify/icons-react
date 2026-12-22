import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/fqyfho74k.css';
import '../../css/t/tonma5b3k.css';
import '../../css/t/t5yxswapk.css';
import '../../css/v/vgl9q3w3w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="fqyfho74k"/><path class="tonma5b3k"/><path class="t5yxswapk"/><path class="vgl9q3w3w"/></g>`,
		"fallback": "matita:radar",
	});
}

export default Component;
