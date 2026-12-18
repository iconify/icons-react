import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/q/qy4e2ebar.css';
import '../../css/q/qcyh1mbvw.css';
import '../../css/s/sz0bteavw.css';
import '../../css/y/y2yk937re.css';
import '../../css/k/kr88rmb7w.css';
import '../../css/v/vbyplhxeb.css';
import '../../css/l/lawrg908g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="qy4e2ebar"/><circle class="qcyh1mbvw"/><circle class="sz0bteavw"/><circle class="y2yk937re"/><circle class="kr88rmb7w"/><circle class="vbyplhxeb"/><circle class="lawrg908g"/></g>`,
		"fallback": "nodo:poker-chip",
	});
}

export default Component;
