import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/c/cvwo9q_mn.css';
import '../../css/i/io--vwzcc.css';
import '../../css/t/tonazvx4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="cvwo9q_mn"/><path class="irrffbcbq"/><path class="io--vwzcc"/><path class="tonazvx4s"/></g>`,
		"fallback": "kineticons:table-properties-duotone",
	});
}

export default Component;
