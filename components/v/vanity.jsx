import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/z/zxfvfsb0l.css';
import '../../css/v/v4ug-cbgs.css';
import '../../css/s/s-45s0bxj.css';
import '../../css/h/h55e01bow.css';
import '../../css/b/bwc4gykcz.css';
import '../../css/h/h39zg4bzb.css';
import '../../css/b/b13y8v-ss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><circle class="zxfvfsb0l"/><path class="v4ug-cbgs"/><path class="s-45s0bxj"/><path class="h55e01bow"/><path class="bwc4gykcz"/><path class="h39zg4bzb"/><path class="b13y8v-ss"/></g>`,
		"fallback": "biskit:vanity",
	});
}

export default Component;
