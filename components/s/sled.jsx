import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ic7hf8bum.css';
import '../../css/q/q4lszgz4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ic7hf8bum"/><line x1="6" x2="6" y1="10.5" y2="16.5"/><line x1="14" x2="14" y1="10.5" y2="16.5"/><path class="q4lszgz4a"/></g>`,
		"fallback": "nodo:sled",
	});
}

export default Component;
