import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b7ykobb8x.css';
import '../../css/n/nmk_rc0kg.css';
import '../../css/m/m2yqdj17k.css';
import '../../css/b/bmag5rjhj.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b7ykobb8x"/><path class="nmk_rc0kg"/><path class="m2yqdj17k"/><path class="bmag5rjhj"/>`,
		"fallback": "devicon:goravel-wordmark",
	});
}

export default Component;
