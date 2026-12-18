import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zn5nmabvp.css';
import '../../css/i/i5kkucywz.css';
import '../../css/r/r3p7r4dou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zn5nmabvp"/><path class="i5kkucywz"/><circle class="r3p7r4dou"/></g>`,
		"fallback": "nodo:mini-pc",
	});
}

export default Component;
