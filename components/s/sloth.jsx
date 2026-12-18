import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xglklabzt.css';
import '../../css/t/t0o-1hb4s.css';
import '../../css/k/kfzuuwg0v.css';
import '../../css/f/fyhrnbgdw.css';
import '../../css/c/ceiezbc_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="xglklabzt"/><path class="t0o-1hb4s"/><line x1="9.44" x2="7.75" y1="11.74" y2="13.25"/><line x1="14.56" x2="16.25" y1="11.74" y2="13.25"/><circle class="kfzuuwg0v"/><circle class="fyhrnbgdw"/><path class="ceiezbc_l"/></g>`,
		"fallback": "nodo:sloth",
	});
}

export default Component;
