import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eh2macc3n.css';
import '../../css/e/ezo9283as.css';
import '../../css/t/tkykc6bws.css';
import '../../css/p/p40xltboa.css';
import '../../css/k/k5zmd0b7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="eh2macc3n"/><path class="ezo9283as"/><path class="tkykc6bws"/><path class="p40xltboa"/><path class="k5zmd0b7k"/></g>`,
		"fallback": "kubai-line:wardrobe",
	});
}

export default Component;
