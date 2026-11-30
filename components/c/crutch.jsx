import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lhejsikkn.css';
import '../../css/f/f2vp59bue.css';
import '../../css/k/kcoqiirkd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lhejsikkn"/><path class="f2vp59bue"/><path class="kcoqiirkd"/></g>`,
		"fallback": "kubai-line:crutch",
	});
}

export default Component;
