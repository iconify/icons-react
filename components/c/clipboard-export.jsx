import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k5t4u-boh.css';
import '../../css/e/eb1vgebrr.css';
import '../../css/y/y0btbbciq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k5t4u-boh"/><path class="eb1vgebrr"/><path class="y0btbbciq"/></g>`,
		"fallback": "biskit:clipboard-export",
	});
}

export default Component;
