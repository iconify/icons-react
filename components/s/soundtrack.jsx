import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b7cnejudl.css';
import '../../css/k/kji2bhbmy.css';
import '../../css/s/swuxphbjk.css';
import '../../css/g/g72wfrm_n.css';
import '../../css/y/y02d0pbqj.css';
import '../../css/n/nmoouyb9r.css';
import '../../css/t/twmqup2ih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="b7cnejudl"/><circle class="kji2bhbmy"/><circle class="swuxphbjk"/><circle class="g72wfrm_n"/><circle class="y02d0pbqj"/><circle class="nmoouyb9r"/><path class="twmqup2ih"/></g>`,
		"fallback": "nodo:soundtrack",
	});
}

export default Component;
