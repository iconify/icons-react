import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s-q6e0b1m.css';
import '../../css/b/bykyb7vsz.css';
import '../../css/r/rsa25vbuu.css';
import '../../css/m/mimjlcclx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="s-q6e0b1m"/><path class="bykyb7vsz"/><circle class="rsa25vbuu"/><path class="mimjlcclx"/></g>`,
		"fallback": "nodo:sleepy",
	});
}

export default Component;
