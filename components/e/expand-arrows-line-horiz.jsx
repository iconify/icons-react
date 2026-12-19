import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s90w7ibfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s90w7ibfg"/>`,
		"fallback": "qingicon:expand-arrows-line-horiz",
	});
}

export default Component;
