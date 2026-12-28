import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pp-ycybxj.css';
import '../../css/h/hu0sh1bsc.css';
import '../../css/w/w41opccwy.css';
import '../../css/t/tvz9xrbji.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pp-ycybxj"/><path class="hu0sh1bsc"/><path class="w41opccwy"/><path class="tvz9xrbji"/>`,
		"fallback": "selfhst:geometrikks",
	});
}

export default Component;
