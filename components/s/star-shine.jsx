import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p_-x_cbuv.css';
import '../../css/r/rtzh4bc0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p_-x_cbuv"/><path class="rtzh4bc0o"/></g>`,
		"fallback": "biskit:star-shine",
	});
}

export default Component;
