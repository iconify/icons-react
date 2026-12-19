import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bu5zmvo_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bu5zmvo_j"/>`,
		"fallback": "qingicon:square-clapperboard",
	});
}

export default Component;
