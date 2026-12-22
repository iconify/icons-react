import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bhq16cvzg.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bhq16cvzg"/>`,
		"fallback": "devicon-plain:rook-wordmark",
	});
}

export default Component;
