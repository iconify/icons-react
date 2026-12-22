import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wmqum_v6j.css';
import '../../css/z/zbnfkhb8o.css';
import '../../css/e/emxwupbtd.css';
import '../../css/c/cv8-ljb-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wmqum_v6j"/><path class="zbnfkhb8o"/><path class="emxwupbtd"/><path class="cv8-ljb-k"/></g>`,
		"fallback": "matita:cast",
	});
}

export default Component;
