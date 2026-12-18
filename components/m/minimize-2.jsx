import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/doq60eb7x.css';
import '../../css/e/eciuaibln.css';
import '../../css/e/eqe5qcb3p.css';
import '../../css/h/hut1axbsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="doq60eb7x"/><path class="eciuaibln"/><path class="eqe5qcb3p"/><path class="hut1axbsl"/></g>`,
		"fallback": "biskit:minimize-2",
	});
}

export default Component;
