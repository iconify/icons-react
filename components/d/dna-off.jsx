import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lkakqtl3f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lkakqtl3f"/>`,
		"fallback": "vadivam:dna-off",
	});
}

export default Component;
