import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/srbaf2kor.css';
import '../../css/l/lxtm5vbjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="srbaf2kor"/><path class="lxtm5vbjq"/></g>`,
		"fallback": "kubai-line:squares-exclude",
	});
}

export default Component;
