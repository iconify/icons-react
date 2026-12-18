import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l-kp94boo.css';
import '../../css/v/v0yqrxboo.css';
import '../../css/o/oma0t8bnj.css';
import '../../css/s/sex5_e2hp.css';
import '../../css/b/bytem0bis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l-kp94boo"/><circle class="v0yqrxboo"/><circle class="oma0t8bnj"/><circle class="sex5_e2hp"/><circle class="bytem0bis"/></g>`,
		"fallback": "nodo:symbol-namespace",
	});
}

export default Component;
