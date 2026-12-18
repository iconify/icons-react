import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/se-x178ei.css';
import '../../css/c/cya0-hbjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="se-x178ei"/><path class="cya0-hbjh"/>`,
		"fallback": "pikaicons:upload-up-contrast",
	});
}

export default Component;
