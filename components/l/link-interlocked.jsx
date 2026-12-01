import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sb95dqjid.css';
import '../../css/b/bc8pfzuqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sb95dqjid"/><path class="bc8pfzuqx"/></g>`,
		"fallback": "lucide:link-interlocked",
	});
}

export default Component;
