import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjz35v_-q.css';
import '../../css/d/dodgqff0r.css';
import '../../css/l/lgjsw_bjh.css';
import '../../css/l/lx2g12brl.css';
import '../../css/q/q52wgu2lo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qjz35v_-q"/><path class="dodgqff0r"/><circle class="lgjsw_bjh"/><circle class="lx2g12brl"/><path class="q52wgu2lo"/></g>`,
		"fallback": "nodo:gorilla",
	});
}

export default Component;
