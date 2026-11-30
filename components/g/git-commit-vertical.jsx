import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kysa_mb0h.css';
import '../../css/r/r9cjmwpnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kysa_mb0h"/><path class="r9cjmwpnb"/></g>`,
		"fallback": "kubai-line:git-commit-vertical",
	});
}

export default Component;
