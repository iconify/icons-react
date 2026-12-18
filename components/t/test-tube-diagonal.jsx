import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lldhkr21q.css';
import '../../css/b/b1zqitlaa.css';
import '../../css/f/fywt03itq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path transform="rotate(45 9.269 10.869)" class="lldhkr21q"/><path transform="rotate(45 9.269 10.869)" class="b1zqitlaa"/><path transform="rotate(45 9.269 10.869)" class="fywt03itq"/></g>`,
		"fallback": "kubai-line:test-tube-diagonal",
	});
}

export default Component;
