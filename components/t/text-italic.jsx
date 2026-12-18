import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ljetz3k3n.css';
import '../../css/w/ws44_-bjy.css';
import '../../css/e/e1725xbag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ljetz3k3n"/><path class="ws44_-bjy"/><path class="e1725xbag"/></g>`,
		"fallback": "biskit:text-italic",
	});
}

export default Component;
