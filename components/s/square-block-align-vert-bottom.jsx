import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xtdxk8oqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xtdxk8oqi"/>`,
		"fallback": "qingicon:square-block-align-vert-bottom",
	});
}

export default Component;
