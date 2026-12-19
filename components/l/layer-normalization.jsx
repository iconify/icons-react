import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qf13i7bpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qf13i7bpg"/>`,
		"fallback": "qingicon:layer-normalization",
	});
}

export default Component;
