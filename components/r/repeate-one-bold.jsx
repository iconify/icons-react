import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gqp5zskzw.css';
import '../../css/t/t7khuek7v.css';
import '../../css/h/hlim0-bwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gqp5zskzw"/><path class="t7khuek7v"/><path class="hlim0-bwq"/></g>`,
		"fallback": "fmicon:repeate-one-bold",
	});
}

export default Component;
