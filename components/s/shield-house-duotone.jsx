import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zcwkwmbkq.css';
import '../../css/o/o15i6bbku.css';
import '../../css/x/xfleyxklg.css';
import '../../css/g/gmhlw_2lu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zcwkwmbkq"/><path class="o15i6bbku"/><path class="o15i6bbku"/><path class="xfleyxklg"/><path class="gmhlw_2lu"/></g>`,
		"fallback": "kineticons:shield-house-duotone",
	});
}

export default Component;
