import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/e/eub1vsbqx.css';
import '../../css/v/v6oq9ghhh.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dxon-mtqm"/><path class="eub1vsbqx"/><path class="v6oq9ghhh"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:grid-bento",
	});
}

export default Component;
