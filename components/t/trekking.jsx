import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uzwg-9jqn.css';
import '../../css/c/ci1-9y8re.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uzwg-9jqn"/><path class="ci1-9y8re"/></g>`,
		"fallback": "tabler:trekking",
	});
}

export default Component;
