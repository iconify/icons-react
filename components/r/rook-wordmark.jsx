import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/acczxgbzk.css';
import '../../css/x/xl-s5zbbt.css';
import '../../css/r/rrcr4qbsm.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="acczxgbzk"/><path class="xl-s5zbbt"/><path class="rrcr4qbsm"/>`,
		"fallback": "devicon:rook-wordmark",
	});
}

export default Component;
