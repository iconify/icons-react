import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n9r_1_bed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n9r_1_bed"/>`,
		"fallback": "qingicon:large-language-model-audio",
	});
}

export default Component;
