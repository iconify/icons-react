import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-n8jybyg.css';
import '../../css/h/h1vqvkbur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b-n8jybyg"/><path class="h1vqvkbur"/></g>`,
		"fallback": "biskit:digital-asset",
	});
}

export default Component;
