import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/atxpbibgu.css';
import '../../css/a/alpu39b4v.css';
import '../../css/t/tdeifqbtu.css';
import '../../css/v/vt2zxx0nf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="atxpbibgu"/><path class="alpu39b4v"/><path class="tdeifqbtu"/><path class="vt2zxx0nf"/></g>`,
		"fallback": "matita:contrast",
	});
}

export default Component;
