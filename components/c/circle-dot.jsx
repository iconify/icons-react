import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/tr2-k0b1g.css';
import '../../css/a/aksqi3byt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="tr2-k0b1g"/><path class="aksqi3byt"/></g>`,
		"fallback": "matita:circle-dot",
	});
}

export default Component;
