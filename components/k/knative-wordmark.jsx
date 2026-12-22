import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-sb31qjg.css';
import '../../css/b/b7_k61ybl.css';
import '../../css/r/rlb734c6s.css';
import '../../css/l/ltghwokjd.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-sb31qjg"/><path class="b7_k61ybl"/><path class="rlb734c6s"/><path class="ltghwokjd"/>`,
		"fallback": "devicon:knative-wordmark",
	});
}

export default Component;
