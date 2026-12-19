import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kbcvvruvb.css';
import '../../css/r/rypsmrbpw.css';
import '../../css/t/t3n57aazz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kbcvvruvb"/><path class="rypsmrbpw"/><path class="t3n57aazz"/></g>`,
		"fallback": "iconaut:folder-box",
	});
}

export default Component;
