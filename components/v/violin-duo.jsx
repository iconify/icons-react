import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ioufxnypm.css';
import '../../css/j/jwn34sbzx.css';
import '../../css/h/hkcj5-bst.css';
import '../../css/t/tw63fvbkj.css';
import '../../css/s/srzbuubgt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ioufxnypm"/><path class="jwn34sbzx wm-a"/><path class="hkcj5-bst wm-a"/><path class="tw63fvbkj"/><path class="srzbuubgt wm-a"/></g>`,
		"fallback": "withicons:violin-duo",
	});
}

export default Component;
