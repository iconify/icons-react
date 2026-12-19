import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/f/fjeljebju.css';
import '../../css/n/nx7pc6bnh.css';
import '../../css/p/pjw5klbkg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uwx98z57t"/><path class="fjeljebju"/><path class="nx7pc6bnh"/><path class="pjw5klbkg"/></g>`,
		"fallback": "fmicon:receive-square-2-broken",
	});
}

export default Component;
