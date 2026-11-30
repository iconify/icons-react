import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/j/j835zw5-z.css';
import '../../css/y/yngda3bvc.css';
import '../../css/t/t80c6b0ls.css';
import '../../css/c/cvwo9q_mn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="j835zw5-z"/><path class="yngda3bvc"/><path class="t80c6b0ls"/><path class="cvwo9q_mn"/></g>`,
		"fallback": "kineticons:grid-duotone",
	});
}

export default Component;
