import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b__aelcei.css';
import '../../css/h/hqb71gbvp.css';
import '../../css/x/xn1puue5t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b__aelcei"/><path class="hqb71gbvp"/><path class="xn1puue5t"/></g>`,
		"fallback": "kubai-line:route",
	});
}

export default Component;
