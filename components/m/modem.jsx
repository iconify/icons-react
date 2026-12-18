import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d82cn01jz.css';
import '../../css/k/kx8js0bsj.css';
import '../../css/d/dqjao-d-s.css';
import '../../css/b/b91vdzb1v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="d82cn01jz"/><path class="kx8js0bsj"/><path class="dqjao-d-s"/><path class="b91vdzb1v"/></g>`,
		"fallback": "kubai-line:modem",
	});
}

export default Component;
