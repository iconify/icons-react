import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/ghefotbkj.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/exog093bi.css';
import '../../css/l/lxphwinnh.css';
import '../../css/k/k5as2npqa.css';
import '../../css/s/suk4jl9xc.css';
import '../../css/w/wjb6yoe7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ghefotbkj secondary"/><g class="dt0cm9dhy primary"><path class="exog093bi"/><path class="lxphwinnh"/><path class="k5as2npqa"/><path class="suk4jl9xc"/><path class="wjb6yoe7v"/></g>`,
		"fallback": "iconaut:steam-duo",
	});
}

export default Component;
