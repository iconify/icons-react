import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/l/l0jcdu80l.css';
import '../../css/l/l4dixdb6z.css';
import '../../css/s/s2810z3jp.css';
import '../../css/y/y-dexwwil.css';
import '../../css/k/kaxzd3bta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="l0jcdu80l"/><path class="l4dixdb6z"/><path class="s2810z3jp"/><path class="y-dexwwil"/><path class="kaxzd3bta"/></g>`,
		"fallback": "fmicon:figma",
	});
}

export default Component;
