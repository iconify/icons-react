import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cqstv9b5d.css';
import '../../css/o/on87yvvoq.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cqstv9b5d"/><path class="on87yvvoq"/>`,
		"fallback": "devicon:riscv-wordmark",
	});
}

export default Component;
