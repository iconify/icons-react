import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/djbuqyc3u.css';
import '../../css/w/wk8n8abhk.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="djbuqyc3u"/><path clip-rule="evenodd" class="wk8n8abhk"/>`,
		"fallback": "qlementine-icons:ui-panel-right-collapse-16",
	});
}

export default Component;
