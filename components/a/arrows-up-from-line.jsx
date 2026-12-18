import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3af1abja.css';
import '../../css/q/qcg8t911e.css';
import '../../css/d/du2265b9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r3af1abja"/><path class="qcg8t911e"/><path class="du2265b9a"/></g>`,
		"fallback": "kubai-line:arrows-up-from-line",
	});
}

export default Component;
