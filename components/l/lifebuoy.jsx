import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/j/jcuj075ob.css';
import '../../css/l/lqpk74cqj.css';
import '../../css/q/qvj9v5tza.css';
import '../../css/a/a_7uqozes.css';
import '../../css/t/tb_uxdbpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ciskmib3d"/><path class="jcuj075ob"/><path class="lqpk74cqj"/><path class="qvj9v5tza"/><path class="a_7uqozes"/><path class="tb_uxdbpg"/></g>`,
		"fallback": "biskit:lifebuoy",
	});
}

export default Component;
