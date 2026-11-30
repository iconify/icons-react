import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sj0nnfbpc.css';
import '../../css/v/vahbqyuig.css';
import '../../css/i/is9e_0bzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sj0nnfbpc"/><path class="sj0nnfbpc"/><path class="vahbqyuig"/><path class="is9e_0bzo"/></g>`,
		"fallback": "kineticons:map-duotone",
	});
}

export default Component;
