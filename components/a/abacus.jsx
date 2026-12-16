import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/ijy-so90j.css';
import '../../css/b/bqeccxccv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ijy-so90j"/><path class="bqeccxccv"/></g>`,
		"fallback": "withicons-kawaii:abacus",
	});
}

export default Component;
