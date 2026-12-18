import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/k/kbzbfnbqp.css';
import '../../css/n/n7mt4bbil.css';
import '../../css/m/m45gjw5_t.css';
import '../../css/h/hd78e_byl.css';
import '../../css/x/x2-4ybijd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="kbzbfnbqp"/><path class="n7mt4bbil"/><path class="m45gjw5_t"/><path class="hd78e_byl"/></g><path class="x2-4ybijd"/>`,
		"fallback": "pikaicons:coffee-cup-01-duo-solid",
	});
}

export default Component;
