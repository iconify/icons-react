import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gx33fob5m.css';
import '../../css/p/p9ryvqbkj.css';
import '../../css/i/i0wn8su2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gx33fob5m"/><path class="p9ryvqbkj"/><path class="i0wn8su2v"/></g>`,
		"fallback": "kubai-line:arrow-down-z-a",
	});
}

export default Component;
