import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bd8rbm5_g.css';
import '../../css/b/bqks6_cii.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bd8rbm5_g"/><path class="bqks6_cii"/>`,
		"fallback": "pikaicons:printer-contrast",
	});
}

export default Component;
