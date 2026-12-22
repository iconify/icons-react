import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kinb4t4jk.css';
import '../../css/g/ggyudyb0x.css';
import '../../css/j/ji16fyybj.css';
import '../../css/g/gkhx0gmuc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="kinb4t4jk"/><path class="ggyudyb0x"/><path class="ji16fyybj"/><path class="gkhx0gmuc"/></g>`,
		"fallback": "matita:martini",
	});
}

export default Component;
