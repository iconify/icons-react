import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/i74dbibpe.css';
import '../../css/y/ym8tadrdf.css';
import '../../css/c/cvgbqx14o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="i74dbibpe wm-shadow"/><path class="wm-shadow ym8tadrdf"/><path class="cvgbqx14o"/></g>`,
		"fallback": "withicons-brutal:rainbow",
	});
}

export default Component;
