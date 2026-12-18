import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cphtlylws.css';
import '../../css/x/xo9tm5bjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cphtlylws"/><path class="xo9tm5bjr"/></g>`,
		"fallback": "biskit:repeat-one",
	});
}

export default Component;
