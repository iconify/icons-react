import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pe8yp1_-l.css';
import '../../css/u/u9a45yb1d.css';
import '../../css/a/ayld08psy.css';
import '../../css/w/wqbe3ebnz.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pe8yp1_-l"/><path class="u9a45yb1d"/><path class="ayld08psy"/><path class="wqbe3ebnz"/>`,
		"fallback": "devicon:imba-wordmark",
	});
}

export default Component;
