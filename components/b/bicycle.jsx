import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r77uihbbb.css';
import '../../css/j/jfzfspbwx.css';
import '../../css/o/oevr_nnui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r77uihbbb"/><path class="jfzfspbwx"/><path class="oevr_nnui"/></g>`,
		"fallback": "kubai-line:bicycle",
	});
}

export default Component;
