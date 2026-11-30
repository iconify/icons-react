import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xc65j5c7r.css';
import '../../css/s/scm71mbcj.css';
import '../../css/u/ubjccc1ae.css';
import '../../css/w/wfnfnulfx.css';
import '../../css/q/qe1_jfidz.css';
import '../../css/v/vajax-0mf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xc65j5c7r"/><path class="scm71mbcj"/><path class="ubjccc1ae"/><path class="wfnfnulfx"/><path class="qe1_jfidz"/><path class="vajax-0mf"/></g>`,
		"fallback": "kineticons:chart-scatter",
	});
}

export default Component;
