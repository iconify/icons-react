import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t_56l0bxg.css';
import '../../css/z/zh23yfb9e.css';
import '../../css/d/d-_4c-bbp.css';
import '../../css/f/f84cehb5n.css';
import '../../css/z/zzt9m-abz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="t_56l0bxg"/><path class="zh23yfb9e"/><path class="d-_4c-bbp"/><path class="f84cehb5n"/><path class="zzt9m-abz"/></g>`,
		"fallback": "matita:cloud-off",
	});
}

export default Component;
