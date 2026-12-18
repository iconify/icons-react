import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a24yqwbfv.css';
import '../../css/z/zls1_oujj.css';
import '../../css/o/oa73fkz3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="a24yqwbfv"/><circle class="zls1_oujj"/><line x1="12" x2="12" y1="2.75" y2="6.5"/><path class="oa73fkz3d"/></g>`,
		"fallback": "nodo:spider",
	});
}

export default Component;
