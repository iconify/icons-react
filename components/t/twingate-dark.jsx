import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ibv4iro3w.css';

const viewBox = {"width":12,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ibv4iro3w"/>`,
		"fallback": "thesvg-color:twingate-dark",
	});
}

export default Component;
