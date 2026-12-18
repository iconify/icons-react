import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/x/xijwopb7u.css';
import '../../css/x/x_7jqccvc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="xijwopb7u"/><path class="x_7jqccvc"/></g>`,
		"fallback": "kubai-line:square-terminal",
	});
}

export default Component;
