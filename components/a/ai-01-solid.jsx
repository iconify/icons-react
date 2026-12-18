import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k2ct46i2n.css';
import '../../css/f/fnn_egnku.css';
import '../../css/l/lzn5ewc9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k2ct46i2n"/><path class="fnn_egnku"/><path class="lzn5ewc9i"/>`,
		"fallback": "pikaicons:ai-01-solid",
	});
}

export default Component;
